import { BrowserRouter, Routes, Route } from "react-router-dom";
import ImageList from './ImageList';
import { ImageListProvider } from "./ImageList";

export default function App() {
  return (
    <ImageListProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ImageList />} />
      </Routes>
    </BrowserRouter>
    </ImageListProvider>
  );
}