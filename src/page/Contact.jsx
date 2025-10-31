import React, { useState } from "react";
import emailjs from "emailjs-com";
import contactImage from "../assets/contact.jpg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_lhww1qf",
        "template_6s66uop",
        formData,
        "8oXWSBFxwQOGI2la3"
      )
      .then((response) => {
        console.log("SUCCESS!", response.status, response.text);
        setFormData({ name: "", email: "", message: "" });
        toast.success("✅ Message sent successfully!", {
          position: "bottom-right",
          autoClose: 3000,
        });
      })
      .catch((err) => {
        console.error("FAILED...", err);
        toast.error("❌ Failed to send message. Please try again!", {
          position: "bottom-right",
          autoClose: 3000,
        });
      });
  };

  return (
    <div className="max-h-full w-full bg-transparent m-0 p-0 overflow-hidden">
      <div className=" items-center text-center text-4xl  text-white font-bold mb-10 mt-10">Contact Me </div>
      <div className="bg-white rounded-xl shadow-lg m-10">
        <div className="flex flex-col lg:flex-row m-4 p-6 bg-[#E9F1F2] rounded-lg shadow-lg">
          <div className="flex-1 p-4">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block font-medium mb-2">Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-[#64FCD9] placeholder-gray-400"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Email:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-[#64FCD9] placeholder-gray-400"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Message:</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-[#64FCD9] placeholder-gray-400"
                  placeholder="Enter your message"
                  rows="4"
                />
              </div>

              <button
                type="submit"
                className="bg-[#64FCD9] text-black font-bold px-4 py-2 rounded-md hover:bg-[#50e6cc] transition duration-300"
              >
                Send
              </button>
            </form>
          </div>

          <div className="flex-1 flex items-center justify-center mt-2 lg:mt-0">
            <img
              src={contactImage}
              alt="Contact"
              className="rounded-lg"
            />
          </div>
        </div>
      </div>

      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </div>
  );
}

export default Contact;





// import React, {useState} from "react";
// import emailjs from "emailjs-com";
// import contactImage from "../assets/contact.jpg";
// function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     emailjs
//       .send(
//         "service_lhww1qf",
//         "template_6s66uop",
//         formData,
//         "8oXWSBFxwQOGI2la3"
//       )
//       .then((response) => {
//         console.log("SUCCESS!", response.status, response.text);
//         setSuccess(true);
//         setError(false);
//         setFormData({ name: "", email: "", message: "" });
//         alert("✅ Message sent successfully!");
//       })
//       .catch((err) => {
//         console.error("FAILED...", err);
//         setError(true);
//         setSuccess(false);
//         alert("❌ Failed to send message. Please try again!");
//       });
//   };

//   return (
//     <div className="min-h-screen w-full bg-transparent m-0 p-0 overflow-hidden">
//       <div className="bg-white rounded-xl shadow-md">
//         <div className="items-center text-center text-4xl  text-white font-bold mb-10 mt-10">
//           Contact ME
//         </div>
//         <div className="flex flex-col lg:flex-row m-4 p-6 bg-[#E9F1F2] rounded-lg shadow-lg">
//           <div className="flex-1 p-4">
//             <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//               <div>
//                 <label className="block font-medium mb-2">Name:</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                   className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-[#64FCD9] placeholder-gray-400"
//                   placeholder="Enter your name"
//                 />
//               </div>
//               <div>
//                 <label className="block font-medium mb-2">Email:</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-[#64FCD9] placeholder-gray-400"
//                   placeholder="Enter your email"
//                 />
//               </div>
//               <div>
//                 <label className="block font-medium mb-2">Message:</label>
//                 <textarea
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                   className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-[#64FCD9] placeholder-gray-400"
//                   placeholder="Enter your message"
//                   rows="4"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="bg-[#64FCD9] text-black font-bold px-4 py-2 rounded-md hover:bg-[#50e6cc] transition duration-300"
//               >
//                 Send
//               </button>
//             </form>
//           </div>
//           <div className="flex-1 flex items-center justify-center mt-4 lg:mt-0">
//             <img
//               src={contactImage}
//               alt="Contact"
//               className="w-full h-auto rounded-lg"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Contact;
