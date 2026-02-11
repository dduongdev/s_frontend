import PostCard from "./components/PostCard";
import { Post } from "./entities/post.entity";

function HomePage() {
  const posts: Post[] = [
    {
      id: 1,
      content: "Hôm nay học React thấy mọi thứ bắt đầu sáng ra 🤯➡️💡",
      authorName: "Dương Đông",
      authorAvatarUrl: "https://i.pravatar.cc/150?img=3",
      createdAt: "2026-02-10T08:30:00Z",
      reactionsCount: 128,
      commentsCount: 24,
      post: null,
      authorUsername: "dduongdev",
      sharesCount: 10,
      medias: [
        {
          id: 1,
          url: "https://picsum.photos/600/400?random=1",
          type: "IMAGE",
          order: 1,
          width: 1920,
          height: 1080
        },
        {
          id: 2,
          url: "https://picsum.photos/600/400?random=2",
          type: "IMAGE",
          order: 2,
          width: 1920,
          height: 1080
        },
        {
          id: 3,
          url: "https://picsum.photos/600/400?random=3",
          type: "IMAGE",
          order: 3,
          width: 1920,
          height: 1080
        },
        {
          id: 4,
          url: "https://picsum.photos/600/400?random=4",
          type: "IMAGE",
          order: 4,
          width: 1920,
          height: 1080
        },
        {
          id: 4,
          url: "https://picsum.photos/600/400?random=4",
          type: "IMAGE",
          order: 4,
          width: 1920,
          height: 1080
        },
      ],
    },
    {
      id: 2,
      content: "Refactor lại code Navigator, cảm giác gọn gàng hẳn 😌",
      authorName: "Frontend Dev",
      authorAvatarUrl: "https://i.pravatar.cc/150?img=8",
      createdAt: "2026-02-09T14:15:00Z",
      reactionsCount: 760,
      commentsCount: 0,
      post: null,
      authorUsername: "frontenddev",
      sharesCount: 3400,
      medias: [
        {
          id: 3,
          url: "https://www.youtube.com/watch?v=ebso7TAe0lM",
          type: "VIDEO",
          order: 1,
          width: 1920,
          height: 1080
        },
      ],
    },
  ];

  return <>
    <div className="home-page">
      {
        posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))
      }
    </div>
  </>
}

export default HomePage