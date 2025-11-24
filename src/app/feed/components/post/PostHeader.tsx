import Image from "next/image";
import { PostType } from "@/types/post";
import moment from "moment";

const PostHeader = ({ post }: { post: PostType }) => {
  return (
    <div className="flex items-center gap-3 mb-3">
      <Image
        src="/images/user.png"
        alt="author"
        width={45}
        height={45}
        className="rounded-full"
      />

      <div>
        <h4 className="font-semibold">
          {post.author.firstName} {post.author.lastName}
        </h4>
        <p className="text-gray-500 text-sm">
          {moment(post.createdAt).fromNow()} • {post.visibility}
        </p>
      </div>

      <button className="ml-auto text-gray-500">⋮</button>
    </div>
  );
};

export default PostHeader;
