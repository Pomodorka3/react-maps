import { ChevronRight, Map } from 'lucide-react';
import { Link, useRoute } from 'wouter';
import { registry } from '../../registry';
import type { Package } from '../../registry';
import { Badge } from '@/components/ui/badge';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from '@/components/ui/sidebar';

function PackageGroup({ pkg }: { pkg: Package }) {
  const [isPackageActive] = useRoute(`/${pkg.id}/:demoId`);

  return (
    <Collapsible defaultOpen={isPackageActive ?? false} className="group/collapsible">
      <SidebarGroup className="py-0">
        <SidebarMenu>
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton
                className="font-semibold tracking-wide text-xs uppercase"
                style={{ '--accent': pkg.accentColor } as React.CSSProperties}
              >
                <span
                  className="size-2 rounded-full flex-shrink-0"
                  style={{ background: 'var(--accent, currentColor)' }}
                />
                <span className="flex-1 truncate">{pkg.name}</span>
                {!pkg.installed && (
                  <Badge
                    variant="outline"
                    className="text-[9px] h-4 px-1.5 font-medium mr-1"
                  >
                    not installed
                  </Badge>
                )}
                <ChevronRight className="size-3.5 text-muted-foreground/60 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
              </SidebarMenuButton>
            </CollapsibleTrigger>

            <CollapsibleContent>
              <SidebarMenuSub>
                {pkg.demos.map((demo) => (
                  <DemoSubItem
                    key={demo.id}
                    packageId={pkg.id}
                    demoId={demo.id}
                    title={demo.title}
                    accentColor={pkg.accentColor}
                  />
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </Collapsible>
  );
}

function DemoSubItem({
  packageId,
  demoId,
  title,
  accentColor,
}: {
  packageId: string;
  demoId: string;
  title: string;
  accentColor: string;
}) {
  const href = `/${packageId}/${demoId}`;
  const [isActive] = useRoute(href);

  return (
    <SidebarMenuSubItem>
      <SidebarMenuSubButton
        asChild
        isActive={isActive ?? false}
        style={
          isActive
            ? ({ '--accent': accentColor, borderLeftColor: accentColor } as React.CSSProperties)
            : undefined
        }
      >
        <Link href={href}>{title}</Link>
      </SidebarMenuSubButton>
    </SidebarMenuSubItem>
  );
}

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      {/* Header */}
      <SidebarHeader className="border-b border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="gap-3">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Map className="size-4" />
              </div>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="font-semibold text-sm">react-maps</span>
                <span className="text-[11px] text-muted-foreground">playground</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent>
        <SidebarGroupContent>
          {registry.map((pkg) => (
            <PackageGroup key={pkg.id} pkg={pkg} />
          ))}
        </SidebarGroupContent>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="border-t border-sidebar-border">
        <p className="px-2 text-[10px] text-muted-foreground/60 leading-relaxed">
          Add a package → edit{' '}
          <code className="font-mono bg-muted px-1 py-px rounded text-[10px]">
            registry/index.ts
          </code>
        </p>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
