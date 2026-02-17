import React, { useEffect, useState } from 'react'

function MediaQuery() {


    function useMediaQuery(query) {
        const [matches, setMatches] = useState(
            window.matchMedia(query).matches
        );
        useEffect(() => {
            const media = window.matchMedia(query);
            const listener = () => setMatches(media.matches);

            media.addEventListener("change", listener);

            return () => media.removeEventListener("change", listener)

        }, [query]);

        return matches;
    };

    const isMobile = useMediaQuery("(max-width: 768px)")
    return (
        <div className='my-5 container'>

            {
                isMobile ? <h3>Mobile View</h3> : <h3>Desktop View</h3>
            }
        </div>
    )
}

export default MediaQuery