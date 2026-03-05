import { useState } from 'react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

interface RequestQuoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productName?: string;
}

export function RequestQuoteModal({ open, onOpenChange, productName }: RequestQuoteModalProps) {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onOpenChange(false);
      toast({ title: 'Quote Requested!', description: 'We will get back to you shortly.' });
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading">Request a Quote</DialogTitle>
          <DialogDescription>
            {productName ? `Inquire about: ${productName}` : 'Tell us what you need and we\'ll get back to you.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="quote-name">Name</Label>
            <Input id="quote-name" required placeholder="Your name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quote-email">Email</Label>
            <Input id="quote-email" type="email" required placeholder="your@email.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quote-phone">Phone</Label>
            <Input id="quote-phone" type="tel" placeholder="+256 ..." />
          </div>
          {productName && (
            <div className="space-y-2">
              <Label htmlFor="quote-product">Product</Label>
              <Input id="quote-product" defaultValue={productName} readOnly className="bg-muted" />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="quote-message">Message</Label>
            <Textarea id="quote-message" placeholder="Tell us about your needs..." rows={3} />
          </div>
          <Button type="submit" disabled={submitting} className="w-full bg-accent text-accent-foreground hover:bg-accent/80">
            {submitting ? 'Sending...' : 'Send Request'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
