import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

function Home() {
  return (
    <div>
      <Header />
      <Sidebar />

      <main>
        <h2>Home Page</h2>
        <p>Welcome to my React Website.</p>
      </main>

      <Footer />
    </div>
  );
}

export default Home;