import { useEffect, useState } from "react";
import styles from "./Home.module.css";
import RocketCard from "../components/RocketCard.tsx";

export type RocketType = {
    id: string;
    name: string;
    description: string;
    flickr_images: string[];
    cost_per_launch: number;
    country: string;
    active: boolean;
}

function Home() {
    const [loading, setLoading] = useState<boolean>(true);
    const [list, setList] = useState<RocketType[]>([]);

    useEffect(() => {
        fetch("https://api.spacexdata.com/v4/rockets")
            .then(res => res.json())
            .then((json: RocketType[])=> {
                setList(json);
                setLoading(false);
            })
            .catch(err=>console.log(err));
    }, []);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>SpaceX Archive</h1>
            </header>
            <main className={styles.content}>
                {loading ? (
                    <div className={styles.loading}>SCANNING FOR ROCKET...</div>
                ) : (
                    <div className={styles.flexContainer}>
                        {list.map((value, index) => (
                            <div key={index} className={styles.flexItem}>
                                <RocketCard rocket={value}/>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Home;