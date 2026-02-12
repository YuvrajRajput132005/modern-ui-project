import FeatureCard from "../components/FeatureCard";

const Projects = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Our AI Projects</h2>

      <div className="row">
        <div className="col-md-4">
          <FeatureCard
            title="AI Chatbot"
            desc="An intelligent chatbot that automates customer support using NLP."
          />
        </div>

        <div className="col-md-4">
          <FeatureCard
            title="Predictive Analytics"
            desc="Machine learning models that forecast trends and business insights."
          />
        </div>

        <div className="col-md-4">
          <FeatureCard
            title="Fraud Detection"
            desc="Real-time AI system to detect suspicious activities securely."
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;
