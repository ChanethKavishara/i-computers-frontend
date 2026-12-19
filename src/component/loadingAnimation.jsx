export default function LoadingAnimation(){
    return (
        <div className="flex flex-col items-center justify-center py-20">

                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600"></div>

                        <p className="mt-4 text-sm font-medium text-slate-500">
                            Loading ...
                        </p>

                    </div>
    )
}