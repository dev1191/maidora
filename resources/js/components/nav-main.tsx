import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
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

export function NavMain({ items }: { items: NavItem[] }) {
    const { currentUrl, isCurrentUrl } = useCurrentUrl();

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
                    <SidebarGroupLabel>{groupLabel}</SidebarGroupLabel>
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
                                                    tooltip={{
                                                        children: item.title,
                                                    }}
                                                >
                                                    {item.icon && <item.icon />}
                                                    <span>{item.title}</span>
                                                    <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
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
                                                                >
                                                                    <Link
                                                                        href={
                                                                            subItem.href
                                                                        }
                                                                        prefetch
                                                                    >
                                                                        <span>
                                                                            {
                                                                                subItem.title
                                                                            }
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
                                        tooltip={{ children: item.title }}
                                    >
                                        <Link href={item.href} prefetch>
                                            {item.icon && <item.icon />}
                                            <span>{item.title}</span>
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
