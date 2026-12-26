<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Domain\Identity\Support\PermissionCatalog;
use App\Http\Controllers\Controller;
use App\Jobs\RunBackupJob;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminBackupController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorizeSuperAdmin($request);

        $diskName = config('backup.backup.destination.disks')[0] ?? 'local';
        $backupName = config('backup.backup.name', config('app.name', 'laravel-backup'));
        $disk = Storage::disk($diskName);

        $search = trim((string) $request->query('search', ''));
        $perPage = min(max((int) $request->query('per_page', 15), 5), 100);
        $page = max((int) $request->query('page', 1), 1);

        $collection = $disk->exists($backupName)
            ? collect($disk->files($backupName))
                ->filter(fn (string $path): bool => str_ends_with($path, '.zip'))
                ->when($search !== '', fn ($items) => $items->filter(
                    fn (string $path): bool => str_contains(strtolower(basename($path)), strtolower($search))
                ))
                ->map(fn (string $path): array => [
                    'path' => $path,
                    'name' => basename($path),
                    'size_bytes' => $disk->size($path),
                    'created_at' => format_datetime(Carbon::createFromTimestamp($disk->lastModified($path))),
                    'timestamp' => $disk->lastModified($path),
                ])
                ->sortByDesc('timestamp')
                ->values()
            : collect();

        $paginator = new LengthAwarePaginator(
            $collection->forPage($page, $perPage)->values(),
            $collection->count(),
            $perPage,
            $page,
            [
                'path' => $request->url(),
                'query' => $request->query(),
            ],
        );

        return Inertia::render('admin/backups/index', [
            'backups' => $paginator,
            'disk' => $diskName,
            'backupName' => $backupName,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    public function run(Request $request): RedirectResponse
    {
        $this->authorizeSuperAdmin($request);

        $validated = $request->validate([
            'only_db' => ['sometimes', 'boolean'],
            'only_files' => ['sometimes', 'boolean'],
        ]);

        RunBackupJob::dispatch(
            onlyDb: (bool) ($validated['only_db'] ?? false),
            onlyFiles: (bool) ($validated['only_files'] ?? false),
        );

        return back()->with('success', 'Backup job queued. Refresh in a moment to see the new archive.');
    }

    public function download(Request $request): StreamedResponse
    {
        $this->authorizeSuperAdmin($request);

        $path = (string) $request->query('path', '');
        $diskName = config('backup.backup.destination.disks')[0] ?? 'local';
        $backupName = config('backup.backup.name', config('app.name', 'laravel-backup'));

        abort_unless(
            $path !== '' && str_starts_with($path, $backupName.'/') && str_ends_with($path, '.zip'),
            404
        );

        $disk = Storage::disk($diskName);
        abort_unless($disk->exists($path), 404);

        return $disk->download($path, basename($path));
    }

    public function destroy(Request $request): RedirectResponse
    {
        $this->authorizeSuperAdmin($request);

        $path = (string) $request->input('path', '');
        $diskName = config('backup.backup.destination.disks')[0] ?? 'local';
        $backupName = config('backup.backup.name', config('app.name', 'laravel-backup'));

        abort_unless(
            $path !== '' && str_starts_with($path, $backupName.'/') && str_ends_with($path, '.zip'),
            404
        );

        $disk = Storage::disk($diskName);
        if ($disk->exists($path)) {
            $disk->delete($path);
        }

        return back()->with('success', 'Backup deleted.');
    }

    private function authorizeSuperAdmin(Request $request): void
    {
        abort_unless(
            $request->user()?->hasRole(PermissionCatalog::ROLE_SUPER_ADMIN) ?? false,
            403
        );
    }
}
