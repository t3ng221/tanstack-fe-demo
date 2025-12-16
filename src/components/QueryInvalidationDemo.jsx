import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { useQueryClient } from '@tanstack/react-query';
import { Alert, Button, Card, Col, Input, List, Row, Space, Spin, Typography } from 'antd';
import { useState } from 'react';
import { useCreatePostMutation, useGetPostsQuery } from '../services/hooks';

const { Title, Paragraph, Text } = Typography;

export default function QueryInvalidationDemo() {
  const [newPostTitle, setNewPostTitle] = useState('');

  const queryClient = useQueryClient();

  const {
    data: posts,
    isLoading,
    error,
    isFetching,
  } = useGetPostsQuery({ page: 1, limit: 5 });

  const createPostMutation = useCreatePostMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts','list'] });
      setNewPostTitle('');
    },
  });



  const handleCreatePost = () => {
    if (!newPostTitle.trim()) return;

    createPostMutation.mutate({
      title: newPostTitle,
      body: 'Demo post body',
    });
  };




  return (
    <div>
      <Card style={{ marginBottom: 24 }}>
        <Title level={3}>🔄 Query Invalidation</Title>
        <Paragraph>
          Refresh data on-demand or automatically after mutations
        </Paragraph>
      </Card>

      {/* Action Bar */}
      <Card 
        style={{ marginBottom: 24 }}
        styles={{
          body: { padding: 24 }
        }}
      >
        <Row gutter={[16, 16]} align="middle" style={{ marginBottom: 20 }}>
      
          <Col>
            <Button
              type="primary"
              icon={<ReloadOutlined spin={isFetching} />}
              loading={isFetching}
              size="large"
              style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none'
              }}
            >
              Invalidate & Refresh
            </Button>
          </Col>
        </Row>

        <Space.Compact style={{ width: '30%',gap:'16px' }} size="large">
          <Input
            value={newPostTitle}
            onChange={(e) => setNewPostTitle(e.target.value)}
            placeholder="Enter new post title..."
            onPressEnter={handleCreatePost}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleCreatePost}
            loading={createPostMutation.isPending}
            disabled={!newPostTitle.trim() || createPostMutation.isPending}
            style={{ borderRadius:'8px' }}
          >
            Create Post
          </Button>
        </Space.Compact>

        {createPostMutation.isSuccess && (
          <Alert
            title="Post created! Query automatically invalidated & refetched"
            type="success"
            showIcon
            closable
            style={{ marginTop: 16 }}
          />
        )}
      </Card>

      {/* Posts List */}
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
          renderItem={(post, index) => (
            <List.Item key={post.id}>
              <Card
                style={{ width: '100%' }}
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
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontSize: 18,
                      fontWeight: 'bold'
                    }}>
                      {index + 1}
                    </div>
                  }
                  title={<Text strong style={{ fontSize: 16 }}>{post.title}</Text>}
                  description={<Paragraph ellipsis={{ rows: 2 }} style={{ marginBottom: 0 }}>{post.body}</Paragraph>}
                />
              </Card>
            </List.Item>
          )}
        />
      )}
    </div>
  );
}
