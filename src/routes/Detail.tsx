import { useParams } from "react-router";
import { useEffect, useState } from "react";
import type { RocketType } from "./Home.tsx";
import styles from "./Detail.module.css";

function Detail() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);
    const [posts, setPosts] = useState<RocketType | null>(null);

    useEffect(() => {
        if (!id) return;
        fetch(`https://api.spacexdata.com/v4/rockets/${id}`)
            .then(res => res.json())
            .then((json: RocketType) => {
                setPosts(json);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div className={styles.loading}>내용을 불러오는 중...</div>
    }

    return <div>
        <h1>{posts.name}</h1>
    </div>
}

export default Detail;