import { createContext, useState, useContext, useCallback } from "react";

const PostsContext = createContext();

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([
    {
      id: "1",
      title: "First Post",
      content: "Hello from my blog!",
      createdAt: new Date().toISOString(),
    },
  ]);

  const addPost = useCallback((title, content) => {
    const newPost = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    setPosts((prev) => [newPost, ...prev]);
  }, []);

  const editPost = useCallback((id, updatedPost) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === id ? { ...post, ...updatedPost } : post))
    );
  }, []);

  const deletePost = useCallback((id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  }, []);

  return (
    <PostsContext.Provider value={{ posts, addPost, editPost, deletePost }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error("usePosts must be used within a PostsProvider");
  }
  return context;
}
