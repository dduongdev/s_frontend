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
      media: [
        {
          id: 1,
          url: "https://picsum.photos/600/400?random=1",
          type: "image",
          order: 1,
        },
        {
          id: 2,
          url: "https://picsum.photos/600/400?random=2",
          type: "image",
          order: 2,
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
      media: [
        {
          id: 3,
          url: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
          type: "video",
          order: 1,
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