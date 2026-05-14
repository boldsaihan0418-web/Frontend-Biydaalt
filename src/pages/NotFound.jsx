import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] p-6 text-center relative overflow-hidden">
      {/* Арын дэвсгэр эффект - 404 текст */}
      <div className="text-9xl font-extrabold text-blue-500 opacity-10 absolute pointer-events-none select-none">
        404
      </div>
      
      <h1 className="text-4xl font-bold mb-4 z-10">Уучлаарай, хуудас олдсонгүй! </h1>
      
      <p className="text-lg opacity-70 mb-8 max-w-md z-10">
        Таны хайсан хаяг устсан эсвэл өөр тийшээ шилжсэн байж магадгүй байна. 
        Доорх товчийг ашиглан үндсэн хуудас руу буцна уу.
      </p>

      {/* Буцах холбоос - /tasks хуудас руу чиглүүлнэ [cite: 36] */}
      <Link to="/tasks" className="z-10">
        <Button 
          variant="primary" 
          className="px-8 py-3 text-lg shadow-lg hover:scale-105 transition-transform"
        >
          Нүүр хуудас руу буцах
        </Button>
      </Link>
    </div>
  );
};

export default NotFound;