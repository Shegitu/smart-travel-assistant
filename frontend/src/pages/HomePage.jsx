function HomePage() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-4xl font-bold text-blue-600">Smart Travel Assistant</h1>
      <p className="mt-4 text-lg">Plan your trips with AI-powered suggestions</p>
      <a href="/plan" className="mt-6 inline-block bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded">
        Start Planning
      </a>
    </div>
  );
}

export default HomePage;
