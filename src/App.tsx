import { useEffect, useState } from "react";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://192.168.29.100:8000";

interface ClusterHealth {
  status: string;
  nodes: any[];
  pods: any[];
  cpu: any[];
  memory: any[];
}

function App() {
  const [metrics, setMetrics] = useState<ClusterHealth | null>(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/v1/cluster-health`
        );

        const data = await response.json();

        setMetrics(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMetrics();

    const interval = setInterval(fetchMetrics, 15000);

    return () => clearInterval(interval);
  }, []);

  const nodeCount =
    metrics?.nodes?.[0]?.value?.[1] || "0";

  const podCount =
    metrics?.pods?.[0]?.value?.[1] || "0";

  const cpuUsage = metrics?.cpu?.[0]?.value?.[1]
    ? Number(metrics.cpu[0].value[1]).toFixed(1)
    : "0";

  const memoryUsage = metrics?.memory?.[0]?.value?.[1]
    ? Number(metrics.memory[0].value[1]).toFixed(1)
    : "0";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>BVR Infra Platform</h1>
        <p>Enterprise Operations Console</p>

        <nav>
          <button>Dashboard</button>
          <button>Kubernetes</button>
          <button>Observability</button>
          <button>GitOps</button>
          <button>Identity</button>
          <button>Automation</button>
          <button>AI Insights</button>
        </nav>

        <div className="environment">
          <span>ENVIRONMENT</span>
          <strong>Production Operational</strong>
        </div>
      </aside>

      <main className="content">
        <header>
          <h2>
            Enterprise Infrastructure Intelligence Platform
          </h2>

          <p>
            Cloud operations, observability,
            Kubernetes intelligence, and GitOps
            monitoring.
          </p>
        </header>

        <section className="metrics-grid">
          <div className="metric-card">
            <h3>Kubernetes Nodes</h3>
            <strong>{nodeCount}</strong>
          </div>

          <div className="metric-card">
            <h3>Running Pods</h3>
            <strong>{podCount}</strong>
          </div>

          <div className="metric-card">
            <h3>CPU Usage</h3>
            <strong>{cpuUsage}%</strong>
          </div>

          <div className="metric-card">
            <h3>Memory Usage</h3>
            <strong>{memoryUsage}%</strong>
          </div>
        </section>

        <section className="overview-grid">
          <div className="overview-card">
            <h2>Live Cluster Overview</h2>

            <div className="overview-row">
              <span>Metrics API</span>
              <strong className="green">
                {metrics?.status || "loading"}
              </strong>
            </div>

            <div className="overview-row">
              <span>Realtime Telemetry</span>
              <strong className="blue">
                Active
              </strong>
            </div>

            <div className="overview-row">
              <span>Polling Interval</span>
              <strong className="yellow">
                15 Seconds
              </strong>
            </div>
          </div>

          <div className="overview-card">
            <h2>Infrastructure Services</h2>

            <div className="services-grid">
              <div>Kubernetes</div>
              <div>Prometheus</div>
              <div>Grafana</div>
              <div>ArgoCD</div>
              <div>Terraform</div>
              <div>VMware</div>
              <div>Azure</div>
              <div>GitHub Actions</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
