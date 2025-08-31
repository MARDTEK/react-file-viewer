import React from 'react';
import { FileViewer } from './pages/FileViewer';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import './styles/App.css';


function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <FileViewer />
      </main>
      <Footer />
    </div>
  );
}

export default App;