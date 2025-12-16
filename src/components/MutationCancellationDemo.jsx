import { ClockCircleOutlined, SendOutlined, StopOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Checkbox, Input, Space, Timeline, Typography } from 'antd';
import { useState } from 'react';
import * as endpoints from '../services/endpoints';
import { useCreatePostMutation } from '../services/hooks';
import http from '../services/http';

const { Title, Text } = Typography;

export default function MutationCancellationDemo() {
  const [postTitle, setPostTitle] = useState('');
  const [simulateSlowRequest, setSimulateSlowRequest] = useState(true);
  const [logs, setLogs] = useState([]);

  const addLog = (message, type = 'info') => {
    setLogs((prev) => [
      { message, type, timestamp: new Date().toLocaleTimeString() },
      ...prev.slice(0, 4),
    ]);
  };

  // Custom mutation function with cancellation support
  const createPostWithCancellation = async (postData) => {
    const abortController = new AbortController();
    createPostWithCancellation.abortController = abortController;

    addLog('🚀 Request started', 'info');

    try {
      if (simulateSlowRequest) {
        addLog('⏰ Simulating 5s delay...', 'warning');
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(resolve, 5000);
          abortController.signal.addEventListener('abort', () => {
            clearTimeout(timeout);
            reject(new DOMException('Aborted', 'AbortError'));
          });
        });
      }

      if (abortController.signal.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }

      const response = await http.post(endpoints.posts, postData, {
        delayTime: 1500,
      });
      addLog('✅ Success!', 'success');
      return response?.data?.data;
    } catch (error) {
      if (error.name === 'AbortError') {
        addLog('🛑 Cancelled', 'error');
      } else {
        addLog(`❌ Failed: ${error.message}`, 'error');
      }
      throw error;
    }
  };

  const createPostMutation = useCreatePostMutation({
    mutationFn: createPostWithCancellation,
    onSuccess: () => {
      setPostTitle('');
    },
  });

  const handleSubmit = () => {
    if (!postTitle.trim()) return;

    createPostMutation.mutate({
      title: postTitle,
      body: 'Demo content',
      userId: 1,
    });
  };

  const handleCancel = () => {
    if (createPostWithCancellation.abortController) {
      createPostWithCancellation.abortController.abort();
    }
  };

  const getLogColor = (type) => {
    const colors = {
      success: 'green',
      error: 'red',
      warning: 'orange',
      info: 'blue'
    };
    return colors[type] || 'blue';
  };

  return (
    <div>
      <Card style={{ marginBottom: 24 }}>
        <Title level={3}>🛑 Mutation Cancellation</Title>
       
      </Card>

      {/* Controls */}
      <Card 
        style={{ marginBottom: 24 }}
        styles={{
          body: { padding: 24 }
        }}
      >
        <Space orientation="vertical" style={{ width: '100%' }} size="large">
          <Input
            size="large"
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            placeholder="Enter post title..."
            onPressEnter={handleSubmit}
          />

          <Checkbox
            checked={simulateSlowRequest}
            onChange={(e) => setSimulateSlowRequest(e.target.checked)}
          >
            <Text strong>⏰ Simulate 5 second delay</Text>
          </Checkbox>

          <Space>
            <Button
              type="primary"
              size="large"
              icon={<SendOutlined />}
              onClick={handleSubmit}
              loading={createPostMutation.isPending}
              disabled={!postTitle.trim()}
              style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none'
              }}
            >
              {createPostMutation.isPending ? 'Sending...' : 'Send Request'}
            </Button>

            {createPostMutation.isPending && (
              <Button
                danger
                type="primary"
                size="large"
                icon={<StopOutlined />}
                onClick={handleCancel}
              >
                Cancel Request
              </Button>
            )}
          </Space>
        </Space>
      </Card>

      {/* Live Activity Log */}
      <Card 
        title={
          <Space>
            <ClockCircleOutlined style={{ fontSize: 20 }} />
            <Text strong style={{ fontSize: 16 }}>Activity Log</Text>
          </Space>
        }
        extra={
          logs.length > 0 && (
            <Button size="small" onClick={() => setLogs([])}>
              Clear
            </Button>
          )
        }
        style={{ background: '#f5f5f5' }}
      >
        {logs.length === 0 ? (
          <Alert
            title="No activity yet. Submit a request to see logs."
            type="info"
            showIcon
          />
        ) : (
          <Timeline
            items={logs.map((log, index) => ({
              color: getLogColor(log.type),
              children: (
                <Space orientation="vertical" size={0}>
                  <Text type="secondary" style={{ fontSize: 12 }}>{log.timestamp}</Text>
                  <Text strong>{log.message}</Text>
                </Space>
              )
            }))}
          />
        )}
      </Card>
    </div>
  );
}
