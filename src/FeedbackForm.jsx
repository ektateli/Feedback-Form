import React, { useState } from 'react'

const FeedbackForm = () => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        rating:'',
        message: ''
    });

    const [error, setError] = useState('');
    const handlechange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        setError('');
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!formData.name || !formData.email || !formData.rating || !formData.message){
            setError("All fields are required");
            return;
        }
        console.log("submitted successfully", formData);
        alert("submitted successfully")
        setFormData({
            name: '',
            email: '',
            rating: '',
            message: ''
        })
    }
  return (
    <div className='min-h-screen bg-gradient-to-r from-indigo-300 to-purple-300 flex items-center justify-center p-4'>
        <div className='bg-white p-8 rounded-2xl shadow-xl max-w-md w-full'>
            <h2 className='text-2xl font-bold text-indigo-700 mb-4 text-center'>Feedback Form

            </h2>
            {
                error && <p className='text-red-500 text-sm mb-4'>error</p>
            }
            <form onSubmit={handleSubmit} className='space-y-4'>
                <input type='text' name="name" placeholder='your Name'
                className='w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-400'
                value={formData.name}
                onChange={handlechange}

                />
                <input type='email' name="email" placeholder='your email'
                className='w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-400'
                value={formData.email}
                onChange={handlechange}

                />
                <select name='rating'
                className='w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-400'
                value={formData.rating}
                onChange={handlechange}
                >
                    <option value="">RateUs</option>
                    <option value="5">⭐️⭐️⭐️⭐️⭐️ Excellent</option>
            <option value="4">⭐️⭐️⭐️⭐️ Good</option>
            <option value="3">⭐️⭐️⭐️ Average</option>
            <option value="2">⭐️⭐️ Poor</option>
            <option value="1">⭐️ Very Bad</option>
                    </select>

            <textarea name='message'
            placeholder='your message'
            rows="4"
            className='w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-400'
            value={formData.message}
            onChange={handlechange}
            ></textarea>
            <button type='submit'
            className='w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition duration-300 ease-in-out'
            >Submit</button>
            </form>
        </div>
        

    </div>
  )
}

export default FeedbackForm