import React from 'react';
import { useParams } from 'react-router-dom';

const Announcement = () => {
    const { studyNum } = useParams()
    console.log(studyNum)
    return (
        <div>

        </div>
    );
};

export default Announcement;