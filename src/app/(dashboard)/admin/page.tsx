'use client';

import PageHeader from '@/components/common/page-header';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { AssessmentResult } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const levelColorMap = {
  'Ad-hoc': 'destructive',
  'Developing': 'secondary',
  'Defined': 'default',
  'Managed': 'outline',
  'Optimized': 'default',
} as const;

function AdminPageSkeleton() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-6 w-96" />
      </div>
      <Card className="glass-card">
        <CardContent className="p-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client Name</TableHead>
                <TableHead>Contact Email</TableHead>
                <TableHead>Submission Date</TableHead>
                <TableHead>Maturity Level</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...Array(3)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-20" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<AssessmentResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedResult = localStorage.getItem('latestAssessmentResult');
      if (savedResult) {
        // In a real app, this would be a list fetched from a database.
        // For now, we'll just show the one result from local storage.
        setSubmissions([JSON.parse(savedResult)]);
      }
    } catch (error) {
      console.error("Failed to load submissions from local storage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return <AdminPageSkeleton />;
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Admin Panel"
        description="View and manage all client assessment submissions."
      />
      
      <Card className="glass-card">
        <CardContent className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client Name</TableHead>
                  <TableHead>Contact Email</TableHead>
                  <TableHead>Submission Date</TableHead>
                  <TableHead>Maturity Level</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {submissions.length > 0 ? (
                  submissions.map((submission) => (
                    <TableRow key={submission.id} className="cursor-pointer hover:bg-muted/20">
                      <TableCell>
                        {/* In a multi-user app, you'd link to a specific client's dashboard.
                            For this single-user demo, we link to the main dashboard. */}
                        <Link href={`/dashboard`} className="hover:underline">
                          <div className="font-medium">{submission.userInfo.companyName}</div>
                        </Link>
                      </TableCell>
                      <TableCell>{submission.userInfo.contactEmail}</TableCell>
                      <TableCell>{new Date(submission.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant={levelColorMap[submission.maturityLevel as keyof typeof levelColorMap] || 'default'}>
                          {submission.maturityLevel}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      No assessment submissions found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
