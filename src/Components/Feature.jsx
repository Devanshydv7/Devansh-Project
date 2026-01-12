

function Feature({icon , title , description}) {
  return (
    <div className="text-center">
        <img src={icon} alt={title} className="mx-auto mb-4 w-24 h-auto object-contain">
        </img>
        <h3 className="font-semibold mb-2">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
    </div>

  )
}

export default Feature







