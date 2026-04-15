import { useEffect, useState } from "react";
import styles from "./Home.module.css";
import { Link } from "react-router";

export type RocketType = {
    id: string;
    name: string;
    first_flight: string;
    wikipedia: string;
    description: string;
}

function Home() {
    const [loading, setLoading] = useState<boolean>(true);
    const [rocket, setRocket] = useState<RocketType[]>([]);

    useEffect(() => {
        fetch("https://api.spacexdata.com/v4/rockets")
            .then(res => res.json())
            .then((json: RocketType[])=> {
                setRocket(json);
                setLoading(false);
            })
            .catch(err=>console.log(err));
    }, []);

    if (loading) {
        return <div className={styles.loading}>화면을 구성 중입니다...</div>;
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Rocket List</h1>
            {rocket.map((value, index) => (
                <fieldset key={index} className={styles.card}>
                    <legend className={styles.name}>{index} - {value.name}</legend>
                    <span className={styles.id}>id: {value.id}</span>
                    <span>
                        <Link to={`/${value.id}`} className={styles.link}>
                            자세히 보기
                        </Link>
                    </span>
                </fieldset>
            ))}
        </div>
    );
}

export default Home;