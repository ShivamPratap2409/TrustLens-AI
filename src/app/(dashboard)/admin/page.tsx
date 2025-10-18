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

// Mock data for multiple submissions
const mockSubmissions = [
  {
    clientId: 'client-123',
    clientName: 'FinSecure Corp',
    contactEmail: 'contact@finsecure.com',
    createdAt: '2025-10-18T12:15:00Z',
    maturityLevel: 'Defined',
  },
  {
    clientId: 'client-456',
    clientName: 'HealthWell AI',
    contactEmail: 'data@healthwell.ai',
    createdAt: '2025-10-17T09:30:00Z',
    maturityLevel: 'Developing',
  },
  {
    clientId: 'client-789',
    clientName: 'RetailBot Inc.',
    contactEmail: 'support@retailbot.com',
    createdAt: '2025-10-16T18:45:00Z',
    maturityLevel: 'Managed',
  },
];

const levelColorMap = {
  'Ad-hoc': 'destructive',
  'Developing': 'secondary',
  'Defined': 'default',
  'Managed': 'outline',
  'Optimized': 'default', // would be nice to have a different color
} as const;


export default function AdminPage() {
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
                {mockSubmissions.map((submission) => (
                  <TableRow key={submission.clientId} className="cursor-pointer hover:bg-muted/20">
                    <TableCell>
                      <Link href={`/dashboard?clientId=${submission.clientId}`} className="hover:underline">
                        <div className="font-medium">{submission.clientName}</div>
                      </Link>
                    </TableCell>
                    <TableCell>{submission.contactEmail}</TableCell>
                    <TableCell>{new Date(submission.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge variant={levelColorMap[submission.maturityLevel as keyof typeof levelColorMap] || 'default'}>
                        {submission.maturityLevel}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
