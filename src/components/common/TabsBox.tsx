import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type React from "react";

interface IBase {
  className?: string;
}

interface ITabsBoxProps extends IBase {
  defaultValue?: string;
  children: React.ReactNode;
}

interface ITabListBoxProps extends IBase {
  children: React.ReactNode;
}

interface ITabsTriggerBoxProps extends IBase {
  value: string;
  label: string;
}

interface ITabsContentBoxProps extends IBase {
  value: string;
  children?: React.ReactNode;
}

function TabsBox({ defaultValue = "", className = "", children }: ITabsBoxProps) {
  return (
    <Tabs defaultValue={defaultValue} className={className}>
      {children}
    </Tabs>
  );
}

function TabsListBox({ className = "", children }: ITabListBoxProps) {
  return <TabsList className={className}>{children}</TabsList>;
}

function TabsTriggerBox({ className = "", value, label }: ITabsTriggerBoxProps) {
  return (
    <TabsTrigger className={className} value={value}>
      {label}
    </TabsTrigger>
  );
}

function TabsContentBox({ className = "", value, children }: ITabsContentBoxProps) {
  return (
    <TabsContent className={className} value={value}>
      {children}
    </TabsContent>
  );
}

export { TabsBox, TabsListBox, TabsTriggerBox, TabsContentBox };
