import AuthLayout from "../../Components/auth/AuthLayout"

function ResetPassword() {
  return (
    <AuthLayout>

        <img
        src="../auth/Layer_1 (1).png"
        alt="Logo"
        className="h-8 m-6"
        ></img>

        <h2 className="text-xl font-semibold mb-2">Reset Password</h2>
        <p className="text-sm text-gray-500 mb-6">Set Your New Password</p>

        <input
        type="password"
        placeholder=" New password"
        className="w-full border px-4 py-2 rounded mb-4"
        ></input>

        <input 
        type="password"
        placeholder="Confirm password"
        className="w-full border px-4 py-2 rounded mb-4"
        ></input>

        <button className="w-full bg-blue-600 text-white py-2 rounded">Verify</button>

    </AuthLayout>
  )
}

export default ResetPassword