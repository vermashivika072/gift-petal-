// frontend/src/components/Recommendations.tsx
import React, { useEffect, useState } from 'react';

interface RecommendationItem {
    id: string;
    metadata: {
        image: string;
        name: string;
    };
}

interface RecommendationsProps {
    currentProductId: string;
}

const Recommendations = ({ currentProductId }: RecommendationsProps) => {
    const [items, setItems] = useState<RecommendationItem[]>([]);

    useEffect(() => {
        fetch(`/api/recommendations/${currentProductId}`)
            .then(res => res.json())
            .then(data => setItems(data));
    }, [currentProductId]);

    return (
        <div className="mt-10">
            <h3 className="text-xl font-semibold mb-4">You May Also Like</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {items.map(item => (
                    <div key={item.id} className="p-4 border rounded-lg hover:shadow-lg transition-all">
                        <img src={item.metadata.image} alt={item.metadata.name} className="rounded" />
                        <p className="mt-2 text-sm font-medium">{item.metadata.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Recommendations;
