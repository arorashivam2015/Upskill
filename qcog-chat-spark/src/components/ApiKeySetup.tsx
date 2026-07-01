
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { storeApiToken, hasApiToken, clearApiToken } from '@/services/api';
import { toast } from 'sonner';

export function ApiKeySetup() {
  const [isOpen, setIsOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');
  
  useEffect(() => {
    // Check if API key exists, if not, show the dialog
    if (!hasApiToken()) {
      setIsOpen(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!apiKey.trim()) {
      toast.error('Please enter a valid API key');
      return;
    }
    
    storeApiToken(apiKey.trim());
    toast.success('API key stored successfully');
    setIsOpen(false);
    setApiKey('');
  };

  const handleClearKey = () => {
    clearApiToken();
    toast.info('API key removed');
    setIsOpen(true);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Set up your Databricks API key</DialogTitle>
            <DialogDescription>
              Enter your Databricks API key to connect to the service.
              This will be stored securely in your browser's local storage.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="grid gap-4 py-4">
            <Input
              id="api-key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your Databricks API key"
              type="password"
              autoComplete="off"
              className="col-span-3"
            />
            <DialogFooter className="sm:justify-end">
              <Button type="submit">Save API Key</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {hasApiToken() && (
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleClearKey}
          className="absolute right-4 top-4"
        >
          Change API Key
        </Button>
      )}
    </>
  );
}
