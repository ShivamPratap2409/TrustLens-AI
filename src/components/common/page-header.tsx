import type { FC, ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description: string | ReactNode;
}

const PageHeader: FC<PageHeaderProps> = ({ title, description }) => {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">{description}</p>
    </div>
  );
};

export default PageHeader;
