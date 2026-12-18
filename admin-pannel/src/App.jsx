import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import MainRoute from './Routes/MainRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3200,
        }}
      />

      <MainRoute />
    </BrowserRouter>
  );
}
