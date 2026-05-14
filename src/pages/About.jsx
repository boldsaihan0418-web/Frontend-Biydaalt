import { Card } from '../components/ui/Card';
import { useAppContext } from '../context/AppContext';

const About = () => {
  const { theme } = useAppContext();

  return (
    <div className="p-6 max-w-4xl mx-auto animate-fadeIn">
      {/* Апп-ын нэр болон товч танилцуулга */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">Mini TaskHub</h1>
        <p className="text-lg opacity-80">
          Хийх ажлаа төлөвлөх, тэмдэглэл хөтлөхөд зориулсан энгийн бөгөөд ухаалаг шийдэл.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Бие даалтын зорилго хэсэг */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-3 border-b pb-2">Зорилго</h2>
          <p className="text-sm leading-relaxed">
            Энэхүү аппликейшн нь React framework ашиглан routing, state management, 
            API integration болон UI/UX-ийн үндсэн зарчмуудыг практик дээр хэрэгжүүлэх 
            зорилгоор бүтээгдсэн.
          </p>
        </Card>

        {/* Ашигласан технологийн жагсаалт */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-3 border-b pb-2">Ашигласан технологи</h2>
          <ul className="list-disc list-inside text-sm space-y-1">
            <li>React (Functional Components & Hooks)</li>
            <li>React Router (Navigation)</li>
            <li>Context API (Theme Management)</li>
            <li>Tailwind CSS (Responsive Design)</li>
            <li>JSONPlaceholder (Mock API)</li>
          </ul>
        </Card>
      </div>

      {/* Апп-ын гол функцууд */}
      <div className="mt-8">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Гол функцууд</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-lg bg-blue-500 bg-opacity-10">
              <span className="block text-2xl mb-2">✅</span>
              <p className="font-medium text-sm text-blue-600">Tasks (Todo)</p>
            </div>
            <div className="p-4 rounded-lg bg-green-500 bg-opacity-10">
              <span className="block text-2xl mb-2">📝</span>
              <p className="font-medium text-sm text-green-600">Simple Notes</p>
            </div>
            <div className="p-4 rounded-lg bg-purple-500 bg-opacity-10">
              <span className="block text-2xl mb-2">🌓</span>
              <p className="font-medium text-sm text-purple-600">Dark/Light Mode</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default About;