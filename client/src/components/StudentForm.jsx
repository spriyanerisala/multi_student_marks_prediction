import { useState } from "react"
import axios from "axios"

const StudentForm = () => {

  const [form, setForm] = useState({
    study_hours: "",
    attendance: "",
    sleep_hours: "",
    previous_marks: "",
    assignment_score: ""
  })

  const [result, setResult] = useState(null)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/predict`,
      form
    )

    setResult(res.data.prediction)
  }

  const clearFields = () => {
    setForm({
      study_hours: "",
      attendance: "",
      sleep_hours: "",
      previous_marks: "",
      assignment_score: ""
    })

    setResult(null)
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-[400px]">

      <h1 className="text-2xl font-bold text-blue-600 text-center mb-6">
        Student Performance Predictor
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="number"
          name="study_hours"
          placeholder="Study Hours"
          value={form.study_hours}
          onChange={handleChange}
          className="w-full p-3 border-blue-500 border rounded-lg"
        />

        <input
          type="number"
          name="attendance"
          placeholder="Attendance %"
          value={form.attendance}
          onChange={handleChange}
          className="w-full p-3 border-blue-500 border rounded-lg"
        />

        <input
          type="number"
          name="sleep_hours"
          placeholder="Sleep Hours"
          value={form.sleep_hours}
          onChange={handleChange}
          className="w-full p-3 border-blue-500 border rounded-lg"
        />

        <input
          type="number"
          name="previous_marks"
          placeholder="Previous Marks"
          value={form.previous_marks}
          onChange={handleChange}
          className="w-full p-3 border-blue-500 border rounded-lg"
        />

        <input
          type="number"
          name="assignment_score"
          placeholder="Assignment Score"
          value={form.assignment_score}
          onChange={handleChange}
          className="w-full p-3  border-blue-500 border rounded-lg"
        />

        <button
          className="w-full bg-blue-500 text-white text-xl font-bold p-3 rounded-lg"
        >
          Predict
        </button>

        <button
          type="button"
          onClick={clearFields}
          className="w-full bg-red-500 font-bold text-xl text-white p-3 rounded-lg"
        >
          Clear
        </button>

      </form>

      {result && (
        <div className="mt-6 bg-gray-100 p-4 text-center rounded-lg">
          <h2 className="font-bold text-blue-700 text-2xl mb-2">Predicted Marks</h2>

          <p className="text-2xl text-orange-700 font-bold">Math:<span className="text-blue-900 font-bold text-2xl">{result.math_marks}</span> </p>
          <p className="text-2xl text-orange-700 font-bold">Science:<span className="text-blue-900 font-bold text-2xl"> {result.science_marks}</span></p>
          <p className="text-2xl text-orange-700 font-bold">English:<span className="text-blue-900 font-bold text-2xl"> {result.english_marks}</span></p>
        </div>
      )}

    </div>
  )
}

export default StudentForm