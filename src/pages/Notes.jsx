import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [formData, setFormData] = useState({ title: '', body: '' });
  const [errors, setErrors] = useState({});

  // 1. Анхны дата татах (JSONPlaceholder-оос)
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then(res => res.json())
      .then(data => setNotes(data))
      .catch(err => console.error("Дата татахад алдаа гарлаа:", err));
  }, []);

  // 2. Оруулах утгыг шалгах (Validation)
  const validate = () => {
    let newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Гарчиг заавал байх ёстой";
    }
    if (formData.body.length < 10) {
      newErrors.body = "Агуулга хамгийн багадаа 10 тэмдэгт байх ёстой";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 3. Тэмдэглэл нэмэх функц
  const handleAddNote = (e) => {
    e.preventDefault(); // Хуудас refresh болохоос сэргийлнэ
    
    console.log("Submit дарагдлаа:", formData); // Туршилтын бичиг

    if (validate()) {
      const newNote = {
        id: Date.now(),
        title: formData.title,
        body: formData.body
      };

      // Жагсаалтын хамгийн дээр шинэ тэмдэглэлийг нэмэх
      setNotes([newNote, ...notes]);
      
      // Формыг цэвэрлэх
      setFormData({ title: '', body: '' });
      setErrors({});
      console.log("Тэмдэглэл амжилттай нэмэгдлээ!");
    } else {
      console.log("Validation алдаатай байна!");
    }
  };

  const handleDelete = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 italic">Notes (Тэмдэглэл)</h1>
      
      <Card className="mb-8 border-2 border-blue-100 dark:border-gray-700">
        <form onSubmit={handleAddNote}>
          <Input 
            label="Гарчиг"
            placeholder="Тэмдэглэлийн нэр..."
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            errorMessage={errors.title}
          />
          <Input 
            label="Агуулга"
            placeholder="Дэлгэрэнгүй бичих (мин 10 тэмдэгт)..."
            value={formData.body}
            onChange={(e) => setFormData({...formData, body: e.target.value})}
            errorMessage={errors.body}
          />
          <Button type="submit" className="w-full mt-2">
            Хадгалах
          </Button>
        </form>
      </Card>

      <div className="space-y-4">
        {notes.map(note => (
          <Card key={note.id} className="relative group">
            <h3 className="font-bold text-lg text-blue-600 dark:text-blue-400">{note.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mt-1">{note.body}</p>
            <button 
              onClick={() => handleDelete(note.id)}
              className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              Устгах
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Notes;