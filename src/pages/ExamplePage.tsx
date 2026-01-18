import { usePosts } from '../hooks/usePosts';
import { useCounterStore } from '../store/useCounterStore';

const ExamplePage = () => {
    const { data: posts, isLoading, error } = usePosts();
    const { count, increment, decrement } = useCounterStore();

    if (isLoading) return <div className="p-5 text-center">Loading...</div>;
    if (error) return <div className="p-5 text-red-500">Error loading posts: {error.message}</div>;

    return (
        <div className="p-5 container mx-auto">
            <h1 className="text-3xl font-bold mb-4">Example Page with Tailwind</h1>

            <div className="mb-5 p-5 border border-gray-300 rounded-lg shadow-sm bg-white dark:bg-gray-800 dark:border-gray-700">
                <h2 className="text-xl font-semibold mb-2">Zustand State Management</h2>
                <p className="mb-2">Current Count: <strong className="text-blue-600">{count}</strong></p>
                <div className="flex gap-2">
                    <button
                        onClick={increment}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                    >
                        Increment
                    </button>
                    <button
                        onClick={decrement}
                        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                    >
                        Decrement
                    </button>
                </div>
            </div>

            <div className="mt-5">
                <h2 className="text-xl font-semibold mb-2">TanStack Query Data Fetching</h2>
                <p className="mb-4 text-gray-600 dark:text-gray-400">Fetching posts from JSONPlaceholder...</p>
                <div className="grid gap-3">
                    {posts?.slice(0, 5).map((post) => (
                        <div key={post.id} className="p-4 border border-gray-100 rounded shadow-sm hover:shadow-md transition bg-gray-50 dark:bg-gray-900 dark:border-gray-700">
                            <h3 className="font-bold text-lg">{post.title}</h3>
                            <p className="text-gray-700 dark:text-gray-300">{post.body}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ExamplePage;
