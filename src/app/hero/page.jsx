import { Button } from "@heroui/react";
import React from "react";

const HeroPage = () => {
    return (
        <div className="container mx-auto text-center h-screen bg-slate-600">
            <h2>Hero Page</h2>
            <div className="flex flex-col justify-center items-center gap-6">
                <Button className="primary">Hero button</Button>
                <Button variant="secondary">Hero button</Button>
                <Button variant="outline">Hero button</Button>
            </div>
        </div>
    );
};

export default HeroPage;
