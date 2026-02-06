import { useAuthStore } from "@/store/useAuthStore";
import CreatePost from "./CreatePost";
import { useSocialPageStore } from "@/store/useSocialPageStore";
import PostElement from "./PostElement";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SafeArea from "../systems/SafeArea";


const FollowContent = () => {
  const { loggedInUser: user } = useAuthStore();
  const {posts} = useSocialPageStore();
  return (
    <div>
      <SafeArea />
      <CreatePost user={user} />
      {posts.map((post) => (
        <PostElement key={post.id} post={post} />
      ))}
      <div className="flex flex-col items-center p-6 gap-3 text-center text-sm text-gray-500 mb-6">
        <FontAwesomeIcon icon={["fas", "circle-check"]} size={"2x"} className="mx-auto text-rose-500" />
        <span>You have reached the end</span>
      </div>
      <div
        aria-label="padding"
        className="w-full h-16 bg-transparent"
      />
    </div>
  );
};

export default FollowContent;
