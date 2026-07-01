
import { ChatProvider } from '@/contexts/chat';
import { MainLayout } from '@/components/MainLayout';

const Index = () => {
  return (
    <ChatProvider>
      <MainLayout />
    </ChatProvider>
  );
};

export default Index;
