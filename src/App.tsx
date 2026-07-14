import './App.css';
import { Button } from './components/Button';
import { Card } from './components/Card/Card';
import { Input } from './components/Input/Input';

function App() {
  return (
    <Card className="max-w-sm mx-auto mt-10">
      <Input label="مقدار تراکنش" placeholder="مثلاً 500000" />
      <div className="mt-4 flex gap-2">
        <Button variant="primary">ثبت</Button>
        <Button variant="secondary">انصراف</Button>
      </div>
    </Card>
  );
}

export default App;
