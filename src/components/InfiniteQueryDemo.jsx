import { CheckCircleOutlined, DownOutlined, LoadingOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Col, List, Row, Spin, Statistic, Typography } from 'antd';
import { useGetInfinitePostsQuery } from '../services/hooks';

const { Title, Paragraph, Text } = Typography;

export default function InfiniteQueryDemo() {
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isFetchingNextPage,
  } = useGetInfinitePostsQuery();

  const totalPosts = data?.pages.reduce((acc, page) => acc + page.posts.length, 0) || 0;
  const allPosts = data?.pages.flatMap(page => page.posts) || [];

  return (
    <div>
      <Card style={{ marginBottom: 24 }}>
        <Title level={3}>♾️ Infinite Query</Title>
        <Paragraph>
          Auto-paginated data loading - Perfect for feeds and endless scrolling
        </Paragraph>
      </Card>

      {/* Visual Metrics */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Posts Loaded"
              value={totalPosts}
              valueStyle={{ color: '#722ed1' }}
              prefix="📝"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Pages Fetched"
              value={data?.pages?.length || 0}
              valueStyle={{ color: '#1890ff' }}
              prefix="📄"
            />
          </Card>
        </Col>
       
      </Row>

      {isLoading ? (
        <Card style={{ textAlign: 'center', padding: '60px 20px' }}>
          <Spin size="large" tip="Loading posts..." />
        </Card>
      ) : error ? (
        <Alert
          title="Error"
          description={error.message}
          type="error"
          showIcon
        />
      ) : (
        <>
          <List
            dataSource={allPosts}
            renderItem={(post) => (
              <List.Item key={post.id}>
                <Card
                  style={{ width: '30%' }}
                  styles={{
                    body: { padding: '20px' }
                  }}
                >
                  <Card.Meta
                    avatar={
                      <div style={{
                        width: 50,
                        height: 50,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: 18,
                        fontWeight: 'bold'
                      }}>
                        {post.post_count}
                      </div>
                    }
                    title={<Text strong style={{ fontSize: 16 }}>{post.title}</Text>}
                    description={<Paragraph ellipsis={{ rows: 2 }} style={{ marginBottom: 0 }}>{post.body}</Paragraph>}
                  />
                </Card>
              </List.Item>
            )}
            style={{ marginBottom: 24 }}
          />

          {/* Load More */}
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            {hasNextPage ? (
              <Button
                type="primary"
                size="large"
                icon={isFetchingNextPage ? <LoadingOutlined /> : <DownOutlined />}
                onClick={() => fetchNextPage()}
                loading={isFetchingNextPage}
                style={{ 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  height: 48,
                  paddingInline: 40,
                  fontSize: 16
                }}
              >
                {isFetchingNextPage ? 'Loading More...' : 'Load More Posts'}
              </Button>
            ) : (
              <Alert
                title="All posts loaded!"
                type="success"
                icon={<CheckCircleOutlined />}
                showIcon
                style={{ maxWidth: 400, margin: '0 auto' }}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}
