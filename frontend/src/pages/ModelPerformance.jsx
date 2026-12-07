import { evaluation } from "../data/mock";
import {
  PageHeader,
  Metric,
  EmptyState,
  FieldList,
} from "../components/ui/Common";
export default function ModelPerformance() {
  return (
    <>
      <PageHeader
        title="Model performance"
        description="Evaluation contracts are prepared. Results require your trained model."
      />
      <div className="notice">
        No trained model has been connected. Evaluation results are unavailable.
      </div>
      <div className="metrics">
        {[
          ["Precision", "precision"],
          ["Recall", "recall"],
          ["F1-score", "f1"],
          ["False-positive rate", "false_positive_rate"],
        ].map(([label, key]) => (
          <Metric
            key={key}
            label={label}
            value={evaluation[key] ?? "Unavailable"}
            note="No evaluation supplied"
          />
        ))}
      </div>
      <div className="bottom-grid">
        <section className="panel">
          <h2>Confusion matrix</h2>
          <EmptyState title="No evaluation records">
            Class labels and counts will appear after manual evaluation
            integration.
          </EmptyState>
        </section>
        <section>
          <h2>Model provenance</h2>
          <FieldList
            fields={[
              ["Model version", evaluation.model_version],
              ["Dataset", evaluation.dataset],
              ["Evaluation status", evaluation.status],
            ]}
          />
          <p className="muted">
            Keep training and test data separate. Record the evaluation dataset,
            class order, model version and decision threshold with genuine
            results.
          </p>
        </section>
      </div>
    </>
  );
}
