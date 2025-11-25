// Test file to verify dashboard components are working correctly
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Skeleton } from "@/components/ui/Skeleton";

export function TestDashboardComponents() {
  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold font-roboto-flex">Dashboard Components Test</h1>
      
      {/* Button Variants */}
      <Card>
        <CardHeader>
          <CardTitle className="font-roboto-flex">Button Variants</CardTitle>
          <CardDescription>Testing all button variants</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="accent">Accent</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="subtle">Subtle</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </CardContent>
      </Card>
      
      {/* Badge Variants */}
      <Card>
        <CardHeader>
          <CardTitle className="font-roboto-flex">Badge Variants</CardTitle>
          <CardDescription>Testing all badge variants</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Badge variant="primary">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="subtle">Subtle</Badge>
        </CardContent>
      </Card>
      
      {/* Input Component */}
      <Card>
        <CardHeader>
          <CardTitle className="font-roboto-flex">Input Component</CardTitle>
          <CardDescription>Testing input component</CardDescription>
        </CardHeader>
        <CardContent>
          <Input placeholder="Enter your text here" />
        </CardContent>
      </Card>
      
      {/* Skeleton Component */}
      <Card>
        <CardHeader>
          <CardTitle className="font-roboto-flex">Skeleton Component</CardTitle>
          <CardDescription>Testing skeleton loading state</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[300px]" />
        </CardContent>
      </Card>
    </div>
  );
}