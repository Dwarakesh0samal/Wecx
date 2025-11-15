import React from 'react'

interface PreviewCardProps {
  projectId: string
  title: string
  description?: string
  imageUrl?: string
  status?: 'generating' | 'ready' | 'error'
}

export default function PreviewCard({ 
  projectId, 
  title, 
  description, 
  imageUrl,
  status = 'ready' 
}: PreviewCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {description && (
          <p className="mt-2 text-sm text-gray-600">{description}</p>
        )}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500">ID: {projectId}</span>
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            status === 'generating' ? 'bg-blue-100 text-blue-800' :
            status === 'ready' ? 'bg-green-100 text-green-800' :
            'bg-red-100 text-red-800'
          }`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
      </div>
    </div>
  )
}
