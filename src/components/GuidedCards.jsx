import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

const GuidedCards = () => {
  const data = [
    {
      icon: "🧘‍♂️",
      title: "Morning energy",
      description:
        "Start your day with a refreshing meditation session to boost your energy and focus.",
      time: "15 mins",
      subscription: "Free",
      link: "/morning-energy",
    },
    {
      icon: "🧘‍♂️",
      title: "Focus & Concentration",
      description:
        "Enhance your mental clarity and concentration with this focused meditation session.",
      time: "15 mins",
      subscription: "Free",
      link: "/focus-and-concentration",
    },
    {
      icon: "🧘‍♂️",
      title: "Stress Relief",
      description: "Release tension and find inner peace",
      time: "15 mins",
      subscription: "Locked",
      link: "/stress-relief",
    },
  ];

  const navigate = useNavigate();

  return (
    <div className="mt-5">
      <ToastContainer />

      <div className="text-center">
        <h3 className="text-xl font-semibold text-black">Guided Meditation</h3>
        <p className="italic">Choose an option</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-5">
        {data.map((item, index) => (
          <div
            className="bg-white rounded-2xl px-5 py-5 shadow-sm border border-gray-100 space-y-3 hover:shadow-md transition cursor-pointer"
            key={index}
            onClick={() => {
              if (item.subscription === "Free") {
                navigate(item.link);
              }
              else{
                 toast.error("🔒 This is a premium session.");
              }
            }}
          >
            <div className="flex items-center gap-2 ">
              <span>{item.icon}</span>
              <h2 className="font-semibold">{item.title}</h2>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed">
              {item.description}
            </p>

            <div className="flex justify-between items-center">
              <span
                className={`${item.subscription === "Free" ? "bg-green-100 text-green-500" : "bg-red-100 text-red-600"} font-medium px-3 py-1 rounded-full`}
              >
                {item.subscription}
              </span>

              <span className="text-sm text-gray-500">{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuidedCards;
