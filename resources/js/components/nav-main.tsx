/* Hallmark · component: sidebar navigation item · genre: modern-minimal · theme: project tokens · states: 8 · contrast: pass · v2.0.0 */
import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavItem } from '@/types';

export const navItemClassName =
    "relative before:content-[''] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent/80 active:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground disabled:cursor-not-allowed disabled:opacity-[0.55] aria-disabled:cursor-not-allowed aria-disabled:opacity-[0.55] data-[active=true]:bg-primary data-[active=true]:font-medium data-[active=true]:text-primary-foreground data-[active=true]:hover:bg-primary/90 data-[active=true]:hover:text-primary-foreground data-[active=true]:active:bg-primary/80 data-[active=true]:active:text-primary-foreground data-[active=true]:before:absolute data-[active=true]:before:inset-y-2 data-[active=true]:before:left-0 data-[active=true]:before:w-0.5 data-[active=true]:before:rounded-full data-[active=true]:before:bg-primary-foreground data-[active=true]:[&>svg]:text-primary-foreground data-[state=open]:data-[active=true]:hover:bg-primary/90 data-[state=open]:data-[active=true]:hover:text-primary-foreground";

export function NavMain({ items }: { items: NavItem[] }) {
    const { currentUrl, isCurrentUrl } = useCurrentUrl();
    const { t } = useTranslation('admin');

    const navLabel = (title: string): string => {
        const key = `nav.${title
            .toLowerCase()
            .replaceAll('&', '')
            .replace(/[^a-z0-9]+/g, '_')
            .replace(/^_+|_+$/g, '')}`;
        return t(key, { defaultValue: title });
    };

    const activeGroupTitle = useMemo(
        () =>
            items.find((item) =>
                item.items?.some((subItem) => isCurrentUrl(subItem.href)),
            )?.title ?? null,
        [items, isCurrentUrl],
    );

    const [openGroup, setOpenGroup] = useState<string | null>(activeGroupTitle);

    useEffect(() => {
        setOpenGroup(activeGroupTitle);
    }, [activeGroupTitle, currentUrl]);

    const grouped = useMemo(() => {
        const map = new Map<string, NavItem[]>();
        for (const item of items) {
            const label =
                (item as NavItem & { group?: string }).group ?? 'Platform';
            const list = map.get(label) ?? [];
            list.push(item);
            map.set(label, list);
        }
        return Array.from(map.entries());
    }, [items]);

    return (
        <>
            {grouped.map(([groupLabel, groupItems]) => (
                <SidebarGroup key={groupLabel} className="px-2 py-0">
                    <SidebarGroupLabel>
                        {t(
                            `groups.${groupLabel
                                .toLowerCase()
                                .replaceAll('&', '')
                                .replace(/[^a-z0-9]+/g, '_')
                                .replace(/^_+|_+$/g, '')}`,
                            { defaultValue: groupLabel },
                        )}
                    </SidebarGroupLabel>
                    <SidebarMenu>
                        {groupItems.map((item) => {
                            if (item.items && item.items.length > 0) {
                                const isGroupActive = item.items.some(
                                    (subItem) => isCurrentUrl(subItem.href),
                                );

                                return (
                                    <Collapsible
                                        key={item.title}
                                        asChild
                                        open={openGroup === item.title}
                                        onOpenChange={(open) =>
                                            setOpenGroup(
                                                open ? item.title : null,
                                            )
                                        }
                                        className="group/collapsible"
                                    >
                                        <SidebarMenuItem>
                                            <CollapsibleTrigger asChild>
                                                <SidebarMenuButton
                                                    isActive={isGroupActive}
                                                    className={navItemClassName}
                                                    tooltip={{
                                                        children: navLabel(
                                                            item.title,
                                                        ),
                                                    }}
                                                >
                                                    {item.icon && <item.icon />}
                                                    <span>
                                                        {navLabel(item.title)}
                                                    </span>
                                                    <ChevronRight className="ml-auto duration-200 group-data-[state=open]/collapsible:rotate-90 motion-safe:transition-transform" />
                                                </SidebarMenuButton>
                                            </CollapsibleTrigger>
                                            <CollapsibleContent>
                                                <SidebarMenuSub>
                                                    {item.items.map(
                                                        (subItem) => (
                                                            <SidebarMenuSubItem
                                                                key={
                                                                    subItem.title
                                                                }
                                                            >
                                                                <SidebarMenuSubButton
                                                                    asChild
                                                                    isActive={isCurrentUrl(
                                                                        subItem.href,
                                                                    )}
                                                                    className={
                                                                        navItemClassName
                                                                    }
                                                                >
                                                                    <Link
                                                                        href={
                                                                            subItem.href
                                                                        }
                                                                        prefetch
                                                                    >
                                                                        <span>
                                                                            {navLabel(
                                                                                subItem.title,
                                                                            )}
                                                                        </span>
                                                                    </Link>
                                                                </SidebarMenuSubButton>
                                                            </SidebarMenuSubItem>
                                                        ),
                                                    )}
                                                </SidebarMenuSub>
                                            </CollapsibleContent>
                                        </SidebarMenuItem>
                                    </Collapsible>
                                );
                            }

                            return (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={isCurrentUrl(item.href)}
                                        className={navItemClassName}
                                        tooltip={{
                                            children: navLabel(item.title),
                                        }}
                                    >
                                        <Link href={item.href} prefetch>
                                            {item.icon && <item.icon />}
                                            <span>{navLabel(item.title)}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>
            ))}
        </>
    );
}
