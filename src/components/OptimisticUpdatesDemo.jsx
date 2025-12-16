import { CheckCircleOutlined, DeleteOutlined } from '@ant-design/icons';
import { useQueryClient } from '@tanstack/react-query';
import { Alert, Button, Card, Col, List, Row, Spin, Typography } from 'antd';
import { useDeletePostMutation, useGetPostsQuery } from '../services/hooks';

const { Title, Paragraph, Text } = Typography;

export default function OptimisticUpdatesDemo() {
  const queryClient = useQueryClient();
  const queryKey = ['posts', 'list', { page: 1, limit: 6 }];

  const { data: posts, isLoading, error } = useGetPostsQuery({ page: 1, limit: 6 });

  const deletePostMutation = useDeletePostMutation({
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey });
      const previousPosts = queryClient.getQueryData(queryKey);
      queryClient.setQueryData(queryKey, (old) =>
        old ? old.filter((post) => post.id !== postId) : []
      );
      return { previousPosts };
    },
    onError: (err, postId, context) => {
      queryClient.setQueryData(queryKey, context.previousPosts);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['posts', 'list'] });
    },
  });


  const handleDelete = (postId) => {
    deletePostMutation.mutate(postId);
  };

  return (
    <div>
      <Card  style={{ marginBottom: 24 }}>
        <Title level={3}>⚡ Optimistic Updates</Title>
        <Paragraph>
          Instant UI updates with automatic rollback on errors - No waiting for server response
        </Paragraph>
      </Card>

      <Alert
        title="Try it out!"
        description="Delete posts - UI updates instantly without waiting for server response"
        type="info"
        showIcon
        icon={<CheckCircleOutlined />}
        style={{ marginBottom: 24 }}
      />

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
        <List
          dataSource={posts}
          renderItem={(post) => (
            <List.Item key={post.id}>
              <Card
                style={{ 
                  width: '30%',
                  background: post.completed 
                    ? 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)'
                    : '#fff'
                }}
                styles={{
                  body: { padding: '20px' }
                }}
              >
                <Row align="middle" gutter={16}>
                  
                  <Col flex="auto">
                    <Text 
                      strong 
                      delete={post.completed}
                      style={{ 
                        fontSize: 16,
                        color: post.completed ? '#52c41a' : '#000'
                      }}
                    >
                      {post.title}
                    </Text>
                    <Paragraph 
                      ellipsis={{ rows: 1 }} 
                      style={{ 
                        marginBottom: 0, 
                        marginTop: 8,
                        color: post.completed ? '#52c41a' : '#666'
                      }}
                    >
                      {post.body}
                    </Paragraph>
                  </Col>
                  <Col>
                    <Button
                      type="primary"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => handleDelete(post.id)}
                    >
                      Delete
                    </Button>
                  </Col>
                </Row>
              </Card>
            </List.Item>
          )}
        />
      )}

      {deletePostMutation.isSuccess && (
        <Alert
          title="Post removed instantly from UI!"
          type="success"
          showIcon
          closable
          style={{ marginTop: 16 }}
        />
      )}
    
    </div>
  );
}
