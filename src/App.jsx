import {
  BookOutlined,
  ReloadOutlined,
  RetweetOutlined,
  RocketOutlined,
  StopOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { Layout, Space, Tabs, Typography } from 'antd';
import BestPracticesDemo from './components/BestPracticesDemo';
import InfiniteQueryDemo from './components/InfiniteQueryDemo';
import MutationCancellationDemo from './components/MutationCancellationDemo';
import OptimisticUpdatesDemo from './components/OptimisticUpdatesDemo';
import QueryInvalidationDemo from './components/QueryInvalidationDemo';
import { StyledLayout } from './styles/styledComponents';


const { Header, Content, Footer } = Layout;
const { Title, Text, Link } = Typography;

function App() {
  const items = [
    {
      key: '1',
      label: (
        <span>
          <RetweetOutlined /> Infinite Query
        </span>
      ),
      children: <InfiniteQueryDemo />,
    },
    {
      key: '2',
      label: (
        <span>
          <ReloadOutlined /> Query Invalidation
        </span>
      ),
      children: <QueryInvalidationDemo />,
    },
    {
      key: '3',
      label: (
        <span>
          <ThunderboltOutlined /> Optimistic Updates
        </span>
      ),
      children: <OptimisticUpdatesDemo />,
    },
    {
      key: '4',
      label: (
        <span>
          <StopOutlined /> Mutation Cancellation
        </span>
      ),
      children: <MutationCancellationDemo />,
    },
    {
      key: '5',
      label: (
        <span>
          <BookOutlined /> Best Practices
        </span>
      ),
      children: <BestPracticesDemo />,
    },
  ];

  return (
    <StyledLayout>
      <Header style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '0 50px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
      }}>
        <Space align="center" style={{ height: '100%' }}>
          <RocketOutlined style={{ fontSize: '32px', color: '#fff' }} />
          <Title level={2} style={{ color: '#fff', margin: 0 }}>
            TanStack Query & Zustand Demo
          </Title>
        </Space>
      </Header>
      
      <Content style={{ padding: '24px 50px', minHeight: 'calc(100vh - 134px)' }}>
        <Tabs 
          defaultActiveKey="1" 
          items={items} 
          size="large"
          type="card"
          tabBarStyle={{
            marginBottom: 24,
            fontWeight: 600
          }}
        />
      </Content>

      <Footer style={{ 
        textAlign: 'center', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff'
      }}>
      </Footer>
    </StyledLayout>
  );
}

export default App;
