import {
  BookOutlined,
  ReloadOutlined,
  RetweetOutlined,
  RocketOutlined,
  StopOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { Layout, Space, Tabs, Typography } from 'antd';
import BestPracticesTab from './components/BestPracticesTab';
import InfiniteQueryTab from './components/InfiniteQueryTab';
import MutationCancelTab from './components/MutationCancelTab';
import OptimisticUpdatesTab from './components/OptimisticUpdatesTab';
import PaginatedQueryTab from './components/PaginatedQueryTab';
import QueryInvalidationTab from './components/QueryInvalidationTab';
import { StyledLayout } from './styles/styledComponents';


const { Header, Content, Footer } = Layout;
const { Title } = Typography;

function App() {
  const items = [
    {
      key: '1',
      label: (
        <span>
          <RetweetOutlined /> Infinite Query
        </span>
      ),
      children: <InfiniteQueryTab />,
    },
    {
      key:'2',
      label:(
        <span>
          <PaginatedQueryTab/> Paginated Query
        </span>
      )
    },
    {
      key: '3',
      label: (
        <span>
          <ReloadOutlined /> Query Invalidation
        </span>
      ),
      children: <QueryInvalidationTab />,
    },
    {
      key: '4',
      label: (
        <span>
          <ThunderboltOutlined /> Optimistic Updates
        </span>
      ),
      children: <OptimisticUpdatesTab />,
    },
    {
      key: '5',
      label: (
        <span>
          <StopOutlined /> Mutation Cancellation
        </span>
      ),
      children: <MutationCancelTab />,
    },
    {
      key: '6',
      label: (
        <span>
          <BookOutlined /> Best Practices
        </span>
      ),
      children: <BestPracticesTab />,
    },
  ];

  return (
    <StyledLayout>
      <Header style={{ 
        background: 'linear-gradient(135deg, #027C89 0%, #FFAC51 100%)',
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
          tabBarGutter={12}
          className="tanstack-tabs"
        />
        <style>{`
          .tanstack-tabs .ant-tabs-tab {
            border-color: #e5e7eb !important;
            border-radius: 12px !important;
            transition: all 0.3s ease;
          }
          
          .tanstack-tabs .ant-tabs-tab:hover {
            color: #027C89 !important;
            border-color: #FFAC51 !important;
          }
          
          .tanstack-tabs .ant-tabs-tab-active {
            background: linear-gradient(135deg, #027C89 0%, #FFAC51 100%) !important;
            border-color: #027C89 !important;
            border-radius: 12px !important;
          }
          
          .tanstack-tabs .ant-tabs-tab-active .ant-tabs-tab-btn {
            color: #fff !important;
          }
          
          .tanstack-tabs .ant-tabs-tab-active .ant-tabs-tab-btn:hover {
            color: #fff !important;
          }
          
          .tanstack-tabs .ant-tabs-tab-active .anticon {
            color: #fff !important;
          }
        `}</style>
      </Content>

      <Footer style={{ 
        textAlign: 'center', 
        background: 'linear-gradient(135deg, #027C89 0%, #FFAC51 100%)',
        color: '#fff'
      }}>
      </Footer>
    </StyledLayout>
  );
}

export default App;
