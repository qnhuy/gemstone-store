import { CreatePostForm } from './(components)/create-post-form'
import { PostList } from './(components)/post-list'
import { RecentPost } from './(components)/recent-post'

export default function PostsPage() {
	return (
		<div>
			<h1>Posts</h1>
			<CreatePostForm />
			<div>
				<PostList />
				<RecentPost />
			</div>
		</div>
	)
}
