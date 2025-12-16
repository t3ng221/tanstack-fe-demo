

import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';
import * as endpoints from './endpoints';
import http from './http';

// Posts -> GET All (with pagination)
const getPosts = async ({ page = 1, limit = 5 }) => {
  const response = await http.get(endpoints.posts, {
    params: { _page: page, _limit: limit },
    delayTime: 800,
  });
  return response?.data?.data;
};

export const useGetPostsQuery = ({ page, limit } = {}) =>
  useQuery({
    queryKey: ['posts', 'list', { page, limit }],
    queryFn: () => getPosts({ page, limit }),
  });

// Posts -> GET Infinite
const getInfinitePosts = async ({ pageParam = 1 }) => {
  const response = await http.get(endpoints.posts, {
    params: { _page: pageParam, _limit: 5 },
    delayTime: 1000,
  });
  const allData = response?.data?.data || [];
  
  // Calculate pagination on client side
  const limit = 5;
  const startIndex = (pageParam - 1) * limit;
  const endIndex = startIndex + limit;
  const data = allData.slice(startIndex, endIndex);
  
  return {
    posts: data,
    nextPage: endIndex < allData.length ? pageParam + 1 : undefined,
    previousPage: pageParam > 1 ? pageParam - 1 : undefined,
  };
};

export const useGetInfinitePostsQuery = () =>
  useInfiniteQuery({
    queryKey: ['posts', 'infinite'],
    queryFn: getInfinitePosts,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
  });


// Posts -> POST (Create)
const createPost = async (data) => {
  const response = await http.post(endpoints.posts, data, {
    delayTime: 1500,
  });
  return response?.data?.data;
};

export const useCreatePostMutation = (options = {}) => useMutation({
  mutationFn: createPost,
  ...options,
});


// Posts -> PATCH (Partial Update)
const patchPost = async ({ id, ...data }) => {
  const response = await http.patch(`${endpoints.posts}/${id}`, data, {
    delayTime: 1500,
  });
  return response?.data?.data;
};

export const usePatchPostMutation = (options = {}) => useMutation({
  mutationFn: patchPost,
  ...options,
});

// Posts -> DELETE
const deletePost = async (id) => {
  await http.delete(`${endpoints.posts}/${id}`, {
    delayTime: 1000,
  });
  return { id };
};

export const useDeletePostMutation = (options = {}) => useMutation({
  mutationFn: deletePost,
  ...options,
});
