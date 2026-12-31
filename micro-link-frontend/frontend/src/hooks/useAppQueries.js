"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  acceptConnectionRequest,
  createPost,
  fetchConnections,
  fetchFeedPosts,
  fetchNotifications,
  fetchRecommendations,
  fetchReceivedRequest,
  fetchSentRequest,
  fetchUserPosts,
  likePost,
  rejectConnectionRequest,
  sendConnectionRequest,
  unlikePost,
} from "../lib/api";

import { queryKeys } from "../lib/query-keys";

function toList(value) {
  if (Array.isArray(value)) return value;
  if (Array.isArray(value?.content)) return value.content;
  if (Array.isArray(value?.items)) return value.items;
  if (Array.isArray(value?.data)) return value.data;
  if (Array.isArray(value?.posts)) return value.posts;
  if (Array.isArray(value?.notifications)) return value.notifications;
  return [];
}

export function useFeedPostsQuery() {
  return useQuery({
    queryKey: queryKeys.feed.posts,
    queryFn: ({ signal }) => fetchFeedPosts({ signal }),
    select: toList,
  });
}

export function useConnectionsQuery() {
  return useQuery({
    queryKey: queryKeys.network.connections,
    queryFn: ({ signal }) => fetchConnections({ signal }),
    select: toList,
  });
}

export function useRecommendationsQuery() {
  return useQuery({
    queryKey: queryKeys.network.recommendations,
    queryFn: ({ signal }) => fetchRecommendations({ signal }),
    select: toList,
  });
}

export function useReceivedRequestsQuery() {
  return useQuery({
    queryKey: queryKeys.network.receivedRequests,
    queryFn: ({ signal }) => fetchReceivedRequest({ signal }),
    select: toList,
  });
}

export function useSentRequestsQuery() {
  return useQuery({
    queryKey: queryKeys.network.sentRequests,
    queryFn: ({ signal }) => fetchSentRequest({ signal }),
    select: toList,
  });
}

export function useNotificationsQuery(enabled = true) {
  return useQuery({
    queryKey: queryKeys.notifications,
    queryFn: ({ signal }) => fetchNotifications({ signal }),
    enabled,
    select: toList,
    staleTime: 15_000,
  });
}

export function useUserPostsQuery(userId, enabled = true) {
  return useQuery({
    queryKey: queryKeys.userPosts(userId),
    queryFn: ({ signal }) => fetchUserPosts(userId, { signal }),
    enabled: Boolean(enabled && userId),
    select: toList,
  });
}
export function useCreatePostMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData) => createPost(formData),

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.feed.posts,
        }),

        queryClient.invalidateQueries({
          queryKey: ["users"],
        }),
      ]);
    },
  });
}

export function useToggleLikeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, currentlyLiked }) => {
      if (currentlyLiked) {
        return unlikePost(postId);
      }
      return likePost(postId);
    },
    onMutate: async ({ postId, currentlyLiked }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.feed.posts });

      const previousPosts = queryClient.getQueryData(queryKeys.feed.posts);

      queryClient.setQueryData(queryKeys.feed.posts, (current) => {
        if (!Array.isArray(current)) return current;

        return current.map((post) => {
          if (post.id !== postId) return post;

          const currentCount = Number(post.likeCount ?? 0);
          return {
            ...post,
            likedByMe: !currentlyLiked,
            likeCount: currentlyLiked
              ? Math.max(0, currentCount - 1)
              : currentCount + 1,
          };
        });
      });

      return { previousPosts };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousPosts !== undefined) {
        queryClient.setQueryData(queryKeys.feed.posts, context.previousPosts);
      }
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.feed.posts });
    },
  });
}

export function useSendConnectionRequestMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId) => sendConnectionRequest(userId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.network.recommendations }),
        queryClient.invalidateQueries({ queryKey: queryKeys.network.sentRequests }),
      ]);
    },
  });
}

export function useAcceptConnectionRequestMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId) => acceptConnectionRequest(userId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.network.all });
    },
  });
}

export function useRejectConnectionRequestMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId) => rejectConnectionRequest(userId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.network.all });
    },
  });
}
