export function getAllPosts() {
	return [
		{ slug: 'hello-world', title: 'Hello World' },
		{ slug: 'another-post', title: 'Another Post' }
	];
}

export function getPost(slug: string) {
	if (slug === 'hello-world') {
		return { title: 'Hello World', content: '<p>My first blog post</p>' };
	}
	if (slug === 'another-post') {
		return { title: 'Another Post', content: '<p>Second post here</p>' };
	}
	return { title: 'Undefined', content: '<p>Error post data</p>' };
}
