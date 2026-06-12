const catalog = [
  {
    slug: "jenkins",
    name: "Jenkins",
    icon: "J",
    color: "#d33833",
    description: "Automation server notes for builds, pipelines, agents, and integrations.",
    sessions: [
      ["jenkins-introduction", "Jenkins Introduction", "Core concepts, controllers, agents, jobs, and the automation lifecycle."],
      ["jenkins-installation", "Jenkins Installation", "Install and secure Jenkins on an Ubuntu host."],
      ["jenkins-pipelines", "Jenkins Pipelines", "Build declarative delivery workflows with Jenkinsfile."],
      ["jenkins-webhooks", "Git Webhooks", "Trigger reliable builds from Git provider events."],
    ],
  },
  {
    slug: "docker",
    name: "Docker",
    icon: "D",
    color: "#2496ed",
    description: "Container images, runtime operations, networking, storage, and Compose.",
    sessions: [
      ["docker-introduction", "Docker Introduction", "Understand containers, isolation, registries, and the Docker architecture."],
      ["images-containers", "Images and Containers", "Build, inspect, run, and manage containerized workloads."],
      ["dockerfile", "Dockerfile", "Create small, secure, repeatable application images."],
      ["docker-compose", "Docker Compose", "Define and operate multi-container applications."],
    ],
  },
  {
    slug: "kubernetes",
    name: "Kubernetes",
    icon: "K",
    color: "#326ce5",
    description: "Cluster architecture, workloads, service discovery, configuration, and operations.",
    sessions: [
      ["kubernetes-introduction", "Kubernetes Introduction", "Learn the control plane, worker nodes, and declarative operations."],
      ["pods", "Pods", "Create, inspect, debug, and design Kubernetes Pods."],
      ["deployments", "Deployments", "Manage stateless workloads, rollouts, and rollback strategies."],
      ["services", "Services", "Expose workloads with stable discovery and load balancing."],
      ["configmaps-secrets", "ConfigMaps and Secrets", "Manage non-sensitive configuration and sensitive values outside container images."],
    ],
  },
  {
    slug: "terraform",
    name: "Terraform",
    icon: "T",
    color: "#7b42bc",
    description: "Infrastructure as code, providers, state, modules, and reusable cloud provisioning.",
    sessions: [
      ["terraform-introduction", "Terraform Introduction", "Understand declarative infrastructure and the Terraform workflow."],
      ["providers-resources", "Providers and Resources", "Configure providers and model infrastructure resources."],
      ["terraform-state", "Terraform State", "Manage state safely for local and team workflows."],
      ["terraform-modules", "Terraform Modules", "Package reusable, composable infrastructure patterns."],
    ],
  },
  {
    slug: "ansible",
    name: "Ansible",
    icon: "A",
    color: "#e00",
    description: "Agentless configuration management with inventories, playbooks, roles, and modules.",
    sessions: [
      ["ansible-introduction", "Ansible Introduction", "Learn inventories, control nodes, managed nodes, and idempotency."],
      ["inventory-adhoc", "Inventory and Ad-hoc Commands", "Organize hosts and run targeted operational commands."],
      ["ansible-playbooks", "Ansible Playbooks", "Automate repeatable configuration with YAML playbooks."],
      ["roles-variables", "Roles and Variables", "Structure reusable automation and manage variable precedence."],
    ],
  },
  {
    slug: "linux",
    name: "Linux",
    icon: "L",
    color: "#e5a50a",
    description: "Administration, processes, permissions, networking, services, and shell operations.",
    sessions: [
      ["linux-filesystem", "Filesystem and Navigation", "Navigate, inspect, search, and manage Linux filesystems."],
      ["permissions-users", "Permissions and Users", "Control ownership, modes, users, groups, and privilege."],
      ["processes-services", "Processes and Services", "Inspect processes and operate systemd services."],
      ["linux-networking", "Linux Networking", "Diagnose interfaces, ports, DNS, routes, and connectivity."],
    ],
  },
  {
    slug: "git",
    name: "Git",
    icon: "G",
    color: "#f05032",
    description: "Version control workflows, branching, history, collaboration, and recovery.",
    sessions: [
      ["git-fundamentals", "Git Fundamentals", "Track changes and understand commits, trees, and repositories."],
      ["branching-merging", "Branching and Merging", "Build clean collaboration workflows with branches and merges."],
      ["remote-workflows", "Remote Workflows", "Synchronize work through remotes, pull requests, and rebasing."],
      ["git-troubleshooting", "Git Troubleshooting", "Recover commits and resolve common repository problems."],
    ],
  },
];

const commandSets = {
  jenkins: [
    ["systemctl status jenkins", "Check the Jenkins service state", "sudo systemctl status jenkins", "Use journalctl when the service is unhealthy."],
    ["journalctl -u jenkins -f", "Stream Jenkins service logs", "sudo journalctl -u jenkins -f", "Press Ctrl+C to stop following logs."],
    ["curl -I localhost:8080", "Verify the Jenkins HTTP endpoint", "curl -I http://localhost:8080/login", "A redirect or 200 response confirms the listener is reachable."],
  ],
  docker: [
    ["docker ps", "List running containers", "docker ps --format 'table {{.Names}}\\t{{.Status}}\\t{{.Ports}}'", "Add -a to include stopped containers."],
    ["docker images", "List locally available images", "docker images --digests", "Review dangling images before cleanup."],
    ["docker logs", "Read container output", "docker logs --tail 100 -f web", "The container must use stdout and stderr for application logs."],
  ],
  kubernetes: [
    ["kubectl get pods", "List Pods in a namespace", "kubectl get pods -n production -o wide", "Use --all-namespaces to inspect the whole cluster."],
    ["kubectl describe pod", "Inspect Pod events and status", "kubectl describe pod api-7d8f9 -n production", "Events at the bottom often reveal scheduling and image failures."],
    ["kubectl logs", "Read container logs", "kubectl logs deploy/api -n production --tail=100", "Add -p for logs from a previous crashed container."],
  ],
  terraform: [
    ["terraform init", "Initialize providers and backend", "terraform init -upgrade", "Commit the dependency lock file after provider changes."],
    ["terraform plan", "Preview infrastructure changes", "terraform plan -out=tfplan", "Review destructive actions before applying."],
    ["terraform apply", "Apply the proposed changes", "terraform apply tfplan", "Using a saved plan ensures the reviewed changes are applied."],
  ],
  ansible: [
    ["ansible all -m ping", "Test managed-node connectivity", "ansible all -i inventory.ini -m ping", "This validates SSH and Python, not ICMP."],
    ["ansible-playbook", "Run an automation playbook", "ansible-playbook -i inventory.ini site.yml --check", "Use --check and --diff before production changes."],
    ["ansible-inventory", "Inspect resolved inventory data", "ansible-inventory -i inventory.ini --graph", "Useful when groups or dynamic inventory behave unexpectedly."],
  ],
  linux: [
    ["systemctl status", "Inspect a systemd unit", "sudo systemctl status nginx", "Use journalctl -u nginx for complete logs."],
    ["ss -tulpn", "List listening network sockets", "sudo ss -tulpn", "Helps confirm which process owns a port."],
    ["find", "Locate files by criteria", "find /var/log -type f -name '*.log' -mtime -2", "Quote wildcard patterns so the shell does not expand them early."],
  ],
  git: [
    ["git status", "Inspect working tree state", "git status --short --branch", "Run before commits, rebases, and branch switches."],
    ["git log", "Review commit history", "git log --oneline --graph --decorate --all", "The graph view makes branch relationships visible."],
    ["git reflog", "Recover moved or lost references", "git reflog --date=relative", "Reflog entries are local and expire over time."],
  ],
};

const setupByConcept = {
  jenkins: [["Install Java", "Install a supported Java runtime before Jenkins.", "sudo apt update && sudo apt install -y fontconfig openjdk-17-jre"], ["Install Jenkins", "Add the official repository and install the service package.", "sudo apt install -y jenkins"], ["Unlock and configure", "Read the initial password and complete the browser setup.", "sudo cat /var/lib/jenkins/secrets/initialAdminPassword"]],
  docker: [["Install Docker Engine", "Install Docker from the official package repository.", "sudo apt install -y docker-ce docker-ce-cli containerd.io"], ["Enable the service", "Start Docker now and during boot.", "sudo systemctl enable --now docker"], ["Verify the runtime", "Run the maintained hello-world verification image.", "sudo docker run --rm hello-world"]],
  kubernetes: [["Install kubectl", "Install a client matching the supported cluster version skew.", "kubectl version --client"], ["Create a local cluster", "Start a Minikube cluster using the Docker driver.", "minikube start --driver=docker"], ["Verify nodes", "Confirm the control plane reports Ready.", "kubectl get nodes -o wide"]],
  terraform: [["Install Terraform", "Install Terraform from the HashiCorp package repository.", "terraform version"], ["Create configuration", "Define the required provider and first resource.", "mkdir infrastructure && cd infrastructure"], ["Initialize workspace", "Download providers and initialize backend metadata.", "terraform init"]],
  ansible: [["Install Ansible", "Install Ansible on the control node.", "python3 -m pip install --user ansible"], ["Create inventory", "Add managed hosts to an inventory group.", "printf '[web]\\nserver1 ansible_host=10.0.0.10\\n' > inventory.ini"], ["Test connection", "Validate credentials and remote Python.", "ansible all -i inventory.ini -m ping"]],
  linux: [["Update packages", "Refresh package metadata before installing utilities.", "sudo apt update"], ["Create lab user", "Use a non-root account for administrative practice.", "sudo adduser devops"], ["Grant admin access", "Add the account to the sudo group.", "sudo usermod -aG sudo devops"]],
  git: [["Install Git", "Install Git using the operating system package manager.", "sudo apt install -y git"], ["Set identity", "Configure the author identity used for new commits.", "git config --global user.name 'DevOps Engineer'"], ["Create repository", "Initialize a project and inspect its default state.", "mkdir git-lab && cd git-lab && git init"]],
};

const errorsByConcept = {
  jenkins: ["Jenkins does not start after a Java upgrade", "Port 8080 is already allocated", "Webhook returns an HTTP 403 response"],
  docker: ["Permission denied on the Docker socket", "Container exits immediately after startup", "Published port cannot be reached"],
  kubernetes: ["Pod remains in Pending state", "ImagePullBackOff blocks startup", "Service has no reachable endpoints"],
  terraform: ["State lock cannot be acquired", "Provider authentication fails", "Plan proposes unexpected resource replacement"],
  ansible: ["Host is unreachable over SSH", "Python interpreter is not discovered", "A task reports changed on every run"],
  linux: ["Service fails immediately after starting", "Permission denied despite expected ownership", "DNS resolution fails while IP connectivity works"],
  git: ["Push is rejected as non-fast-forward", "Merge leaves unresolved conflicts", "A commit appears to have been lost"],
};

const solutions = {
  jenkins: "Inspect systemd logs, verify the configured Java path, and confirm the service user can read its home directory.",
  docker: "Inspect container state and logs, verify daemon access, and test port bindings from the host before changing firewall rules.",
  kubernetes: "Describe the affected resource, read recent events, validate selectors, and inspect logs for both current and previous containers.",
  terraform: "Refresh credentials, verify backend access, inspect state ownership, and review the plan without manually editing state files.",
  ansible: "Run with increased verbosity, verify inventory variables and SSH access, then isolate the failing module on one host.",
  linux: "Read the relevant journal, verify permissions and process ownership, then test the underlying command outside the service manager.",
  git: "Preserve the working tree, inspect the commit graph and reflog, then choose merge, rebase, reset, or revert based on shared history.",
};

function makeSession(concept, entry, sessionIndex, conceptIndex) {
  const [slug, title, summary] = entry;
  const commands = commandSets[concept.slug].map(([command, purpose, example, notes], index) => ({
    id: `${concept.slug}-${slug}-cmd-${index + 1}`,
    command,
    purpose,
    example,
    notes,
  }));
  const related = [
    `${catalog[(conceptIndex + 1) % catalog.length].slug}/${catalog[(conceptIndex + 1) % catalog.length].sessions[sessionIndex % 4][0]}`,
    `${concept.slug}/${concept.sessions[(sessionIndex + 1) % concept.sessions.length][0]}`,
    `${catalog[(conceptIndex + 2) % catalog.length].slug}/${catalog[(conceptIndex + 2) % catalog.length].sessions[(sessionIndex + 1) % 4][0]}`,
  ];

  return {
    slug,
    title,
    number: sessionIndex + 1,
    date: `2026-${String((conceptIndex % 6) + 1).padStart(2, "0")}-${String(5 + sessionIndex * 4).padStart(2, "0")}`,
    summary,
    tags: [concept.name, sessionIndex % 2 ? "Hands-on" : "Fundamentals", conceptIndex % 2 ? "Operations" : "Automation"],
    topics: [title, `${concept.name} workflow`, "Operational best practices", "Verification and troubleshooting"],
    theory: [
      `${title} is a foundational part of a reliable ${concept.name} workflow. ${summary} The goal is to understand both the normal execution path and the signals that explain failures.`,
      `In production, prefer repeatable configuration, least-privilege access, version-controlled changes, and observable outcomes. Validate each change in a small scope before applying it broadly.`,
    ],
    architecture: `${concept.name} clients submit desired operations to the primary service interface. The platform validates the request, coordinates the underlying runtime, stores durable configuration where required, and exposes status through logs, events, and command-line queries.`,
    setupSteps: setupByConcept[concept.slug].map(([titleText, description, command], index) => ({
      title: titleText,
      description,
      command,
      notes: index === 2 ? "Record the verification output with the session notes." : "Confirm this step succeeds before continuing.",
    })),
    commands,
    screenshots: [
      { title: `${concept.name} command output`, caption: `Expected terminal output while validating ${title}.`, type: "terminal" },
      { title: `${concept.name} workflow view`, caption: `A reference view of the ${title.toLowerCase()} workflow.`, type: "diagram" },
    ],
    exercise: `Create a small ${concept.name} lab for ${title.toLowerCase()}. Capture the configuration, run the verification commands, deliberately introduce one safe failure, and document the signal that identifies its root cause.`,
    scenario: `A delivery team needs to use ${title.toLowerCase()} consistently across development and production. Define a version-controlled baseline, a verification procedure, an owner, and a rollback path before adoption.`,
    errors: errorsByConcept[concept.slug].map((error, index) => ({
      title: error,
      cause: index === 0 ? "A dependency, permission, or runtime prerequisite is missing." : index === 1 ? "Configuration differs from the expected environment." : "The integration boundary rejects or cannot route the request.",
      solution: solutions[concept.slug],
    })),
    interview: [
      { question: `What problem does ${title} solve?`, answer: `${title} provides a repeatable way to ${summary.charAt(0).toLowerCase() + summary.slice(1)}` },
      { question: `How would you troubleshoot ${title} in production?`, answer: `Start with scope and recent changes, inspect status and logs, validate dependencies, reproduce safely, and verify the fix with an explicit health check.` },
      { question: `What production practice matters most for this topic?`, answer: "Keep configuration versioned, permissions minimal, behavior observable, and rollback steps tested." },
    ],
    revision: [`Purpose: ${summary}`, `Verify with: ${commands[0].example}`, `Troubleshoot from status, events, logs, dependencies, then network.`],
    references: [
      { label: `${concept.name} official documentation`, url: officialDocs[concept.slug] },
      { label: "DevOps reference repository", url: "https://github.com/" },
    ],
    related,
  };
}

const officialDocs = {
  jenkins: "https://www.jenkins.io/doc/",
  docker: "https://docs.docker.com/",
  kubernetes: "https://kubernetes.io/docs/",
  terraform: "https://developer.hashicorp.com/terraform/docs",
  ansible: "https://docs.ansible.com/",
  linux: "https://www.kernel.org/doc/",
  git: "https://git-scm.com/doc",
};

const sessionArtifacts = {
  "jenkins-introduction": ["Jenkinsfile", "groovy", `pipeline {
  agent any
  stages {
    stage('Verify') {
      steps {
        echo 'Jenkins is ready'
      }
    }
  }
}`],
  "jenkins-installation": ["install-jenkins.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
sudo apt update
sudo apt install -y fontconfig openjdk-17-jre
sudo apt install -y jenkins
sudo systemctl enable --now jenkins
sudo systemctl status jenkins --no-pager`],
  "jenkins-pipelines": ["Jenkinsfile", "groovy", `pipeline {
  agent any
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Test') { steps { sh 'npm ci && npm test' } }
    stage('Build') { steps { sh 'npm run build' } }
  }
  post {
    always { archiveArtifacts artifacts: 'dist/**' }
  }
}`],
  "jenkins-webhooks": ["verify-webhook.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
JENKINS_URL="\${JENKINS_URL:-http://localhost:8080}"
curl --fail --silent --show-error \
  "\${JENKINS_URL}/login" >/dev/null
echo "Jenkins endpoint is reachable"`],
  "docker-introduction": ["docker-lab.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
docker pull nginx:1.27-alpine
docker run --name web -d -p 8080:80 nginx:1.27-alpine
docker ps --filter name=web
curl --fail http://localhost:8080`],
  "images-containers": ["container-workflow.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
docker build -t devops-demo:1.0 .
docker run --name devops-demo -d -p 8080:80 devops-demo:1.0
docker inspect devops-demo
docker logs devops-demo`],
  dockerfile: ["Dockerfile", "dockerfile", `FROM nginx:1.27-alpine
COPY ./dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget -qO- http://localhost/ || exit 1
USER nginx`],
  "docker-compose": ["compose.yaml", "yaml", `services:
  web:
    image: nginx:1.27-alpine
    ports:
      - "8080:80"
    volumes:
      - ./site:/usr/share/nginx/html:ro
    restart: unless-stopped
  redis:
    image: redis:7-alpine
    restart: unless-stopped`],
  "kubernetes-introduction": ["namespace.yaml", "yaml", `apiVersion: v1
kind: Namespace
metadata:
  name: devops-lab
  labels:
    environment: training`],
  pods: ["pod.yaml", "yaml", `apiVersion: v1
kind: Pod
metadata:
  name: nginx-pod
  labels:
    app: nginx
spec:
  containers:
    - name: nginx
      image: nginx:1.27-alpine
      ports:
        - containerPort: 80
      resources:
        requests:
          cpu: 50m
          memory: 64Mi`],
  deployments: ["deployment.yaml", "yaml", `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: nginx
          image: nginx:1.27-alpine
          ports:
            - containerPort: 80`],
  services: ["service.yaml", "yaml", `apiVersion: v1
kind: Service
metadata:
  name: web-service
spec:
  type: ClusterIP
  selector:
    app: web
  ports:
    - name: http
      port: 80
      targetPort: 80`],
  "terraform-introduction": ["main.tf", "hcl", `terraform {
  required_version = ">= 1.8.0"
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.5"
    }
  }
}

resource "local_file" "example" {
  filename = "\${path.module}/output.txt"
  content  = "Managed by Terraform"
}`],
  "providers-resources": ["main.tf", "hcl", `terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

resource "aws_s3_bucket" "logs" {
  bucket = var.bucket_name
}`],
  "terraform-state": ["backend.tf", "hcl", `terraform {
  backend "s3" {
    bucket         = "company-terraform-state"
    key            = "dev/network/terraform.tfstate"
    region         = "ap-south-1"
    encrypt        = true
    dynamodb_table = "terraform-locks"
  }
}`],
  "terraform-modules": ["main.tf", "hcl", `module "network" {
  source = "./modules/network"

  name       = "dev-network"
  cidr_block = "10.20.0.0/16"
  az_count   = 2
}

output "vpc_id" {
  value = module.network.vpc_id
}`],
  "ansible-introduction": ["inventory.ini", "ini", `[web]
web01 ansible_host=10.0.1.10
web02 ansible_host=10.0.1.11

[web:vars]
ansible_user=ubuntu
ansible_python_interpreter=/usr/bin/python3`],
  "inventory-adhoc": ["inventory.ini", "ini", `[production:children]
web
database

[web]
web01 ansible_host=10.0.1.10

[database]
db01 ansible_host=10.0.2.10`],
  "ansible-playbooks": ["site.yml", "yaml", `---
- name: Configure web servers
  hosts: web
  become: true
  tasks:
    - name: Install nginx
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true
    - name: Start nginx
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true`],
  "roles-variables": ["site.yml", "yaml", `---
- name: Apply the web server role
  hosts: web
  become: true
  vars:
    http_port: 8080
    app_environment: production
  roles:
    - role: webserver`],
  "linux-filesystem": ["filesystem-audit.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
df -hT
du -sh /var/log/* 2>/dev/null | sort -h
find /var/log -type f -name '*.log' -mtime -2 -print
lsblk --fs`],
  "permissions-users": ["create-app-user.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
sudo useradd --create-home --shell /bin/bash appuser
sudo install -d -o appuser -g appuser -m 0750 /opt/myapp
sudo usermod -aG www-data appuser
id appuser`],
  "processes-services": ["myapp.service", "ini", `[Unit]
Description=Example application service
After=network-online.target

[Service]
User=appuser
WorkingDirectory=/opt/myapp
ExecStart=/opt/myapp/bin/server
Restart=on-failure

[Install]
WantedBy=multi-user.target`],
  "linux-networking": ["network-check.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
ip -brief address
ip route
ss -tulpn
getent hosts example.com
curl --fail --head https://example.com`],
  "git-fundamentals": ["git-workflow.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
git init
git add README.md
git commit -m "docs: add project readme"
git status --short --branch
git log --oneline --decorate -5`],
  "branching-merging": ["feature-workflow.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
git switch -c feature/health-check
git add .
git commit -m "feat: add health check"
git switch main
git merge --no-ff feature/health-check`],
  "remote-workflows": ["remote-workflow.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
git fetch origin --prune
git switch feature/api
git rebase origin/main
git push --force-with-lease origin feature/api`],
  "git-troubleshooting": ["recover-commit.sh", "bash", `#!/usr/bin/env bash
set -euo pipefail
git status --short --branch
git reflog --date=relative -10
git show HEAD@{1}
# Recover after verifying the commit:
# git branch recovered-work HEAD@{1}`],
};

const orderedDefinitions = {
  jenkins: "Jenkins is an automation server used to execute repeatable build, test, delivery, and operational workflows.",
  docker: "Docker packages an application and its dependencies into portable images that run as isolated containers.",
  kubernetes: "Kubernetes is a declarative orchestration platform that schedules, exposes, and maintains containerized workloads.",
  terraform: "Terraform is an infrastructure-as-code tool that creates and changes resources from declarative configuration.",
  ansible: "Ansible is an agentless automation tool that configures systems over SSH using inventories, modules, and playbooks.",
  linux: "Linux provides the operating-system foundation for users, files, processes, services, storage, and networking.",
  git: "Git is a distributed version-control system that records project history and supports safe collaboration.",
};

function buildOrderedSession(base, concept) {
  const artifact = sessionArtifacts[base.slug];
  const file = artifact && {
    title: artifact[0],
    language: artifact[1],
    code: artifact[2],
    type: "manifest",
    caption: `Reusable ${artifact[0]} example for ${base.title}.`,
  };
  const setupCommands = base.setupSteps.map((step, index) => ({
    id: `${concept.slug}-${base.slug}-setup-${index + 1}`,
    command: step.command.split(" ")[0],
    purpose: step.title,
    example: step.command,
    notes: step.notes,
  }));
  const isInstallation = base.slug.includes("installation");
  const commands = isInstallation ? [...setupCommands, ...base.commands] : base.commands;
  const commandIds = commands.map((command) => command.id);

  return {
    ...base,
    commands,
    screenshots: file ? [file] : [],
    orderedContent: [
      {
        id: base.slug,
        title: `1. ${base.title}`,
        definition: `${orderedDefinitions[concept.slug]} ${base.summary}`,
        note: base.theory[1],
        groups: [
          {
            title: "Concept and workflow",
            description: base.theory[0],
            commandIds: [],
            files: [],
          },
          ...(isInstallation ? [{
            title: "Installation and verification",
            description: `Install the required components for ${base.title.toLowerCase()} and verify the service before continuing.`,
            commandIds: setupCommands.map((command) => command.id),
            files: file ? [file.title] : [],
          }] : []),
          {
            title: isInstallation ? "Operational commands" : "Commands and practical workflow",
            description: `Use these commands while working with ${base.title.toLowerCase()}. Each command includes its purpose and an operational note.`,
            commandIds: isInstallation ? base.commands.map((command) => command.id) : commandIds,
            files: isInstallation ? [] : file ? [file.title] : [],
          },
          {
            title: "Verification and troubleshooting",
            description: `Confirm the expected state, inspect logs or history, and use the reference file above as a repeatable baseline for ${base.title.toLowerCase()}.`,
            commandIds: [],
            runCommands: [base.commands[0].example],
            files: [],
          },
        ],
      },
    ],
  };
}

function buildConfigMapsAndSecretsSession(base) {
  return {
    ...base,
    number: 79,
    date: "2026-06-11",
    summary: "Create ConfigMaps and Secrets imperatively or declaratively, then inject complete resources or selected keys into Pods.",
    tags: ["Kubernetes", "ConfigMaps", "Secrets", "Configuration", "Hands-on"],
    topics: [
      "ConfigMap definition and use cases",
      "Imperative ConfigMap creation from literals, environment files, and regular files",
      "Declarative ConfigMap manifests",
      "Injecting all ConfigMap values with envFrom",
      "Injecting selected ConfigMap keys with configMapKeyRef",
      "Secret definition, base64 encoding, and manifests",
      "Injecting complete Secrets and selected Secret keys into containers",
    ],
    theory: [
      "A ConfigMap is a Kubernetes API object used to store non-confidential configuration as key-value pairs. It separates environment-specific settings from container images, allowing the same image to be reused across development, testing, and production. ConfigMaps can be consumed as environment variables, command-line arguments, or mounted files.",
      "A Secret is a Kubernetes API object intended for sensitive values such as usernames, passwords, tokens, and certificates. Values placed under the data field are base64-encoded, not encrypted. Access should therefore be protected with RBAC, and encryption at rest should be enabled for production clusters.",
      "Imperative commands are convenient for quick experiments and labs. Declarative YAML manifests are preferred for repeatable environments because they can be reviewed, version-controlled, and applied consistently.",
    ],
    architecture: "ConfigMaps and Secrets are stored through the Kubernetes API. During Pod creation, the kubelet retrieves the referenced objects and exposes their values to containers as environment variables or files. Environment variables are fixed when the container starts; changes to the source object do not automatically update existing environment variables.",
    setupSteps: [
      {
        title: "Create a ConfigMap from literal values",
        description: "Create firstcm directly from command-line key-value pairs.",
        command: "kubectl create configmap firstcm --from-literal=env=dev --from-literal=app=swiggy",
        notes: "The short resource alias cm is valid, but configmap is clearer in reusable documentation.",
      },
      {
        title: "Create a ConfigMap from an environment file",
        description: "Save app, version, and environment values in file.env, then import every entry.",
        command: "kubectl create configmap secondcm --from-env-file=file.env",
        notes: "Each non-comment line in the file must use KEY=VALUE syntax.",
      },
      {
        title: "Create a ConfigMap from a regular file",
        description: "Store the complete app.properties file as one ConfigMap entry.",
        command: "kubectl create configmap thirdcm --from-file=app.properties",
        notes: "The filename becomes the key and the complete file contents become its value.",
      },
      {
        title: "Apply a declarative ConfigMap",
        description: "Create or update fourthcm from the version-controlled manifest.",
        command: "kubectl apply -f configmap.yaml",
        notes: "kubectl apply is preferred for declarative resources because the command is repeatable.",
      },
      {
        title: "Create a Secret from literal values",
        description: "Create a generic Secret containing a username and password.",
        command: "kubectl create secret generic firstsecret --from-literal=username=aswanth --from-literal='password=aswanth@123'",
        notes: "Literal secrets can be exposed in shell history. Use protected files or a secret manager in production.",
      },
      {
        title: "Apply a declarative Secret",
        description: "Encode the values with base64, place them in secret.yaml, and apply the manifest.",
        command: "kubectl apply -f secret.yaml",
        notes: "Base64 is encoding, not encryption. Restrict Secret access with Kubernetes RBAC.",
      },
    ],
    commands: [
      {
        id: "kubernetes-configmaps-secrets-cmd-1",
        command: "kubectl get configmaps",
        purpose: "List ConfigMaps in the current namespace",
        example: "kubectl get configmaps",
        notes: "The aliases kubectl get configmap and kubectl get cm are also valid.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-2",
        command: "kubectl describe configmap",
        purpose: "Display ConfigMap metadata, keys, and stored values",
        example: "kubectl describe configmap fourthcm",
        notes: "Add -n <namespace> when the resource is outside the current namespace.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-3",
        command: "kubectl create configmap --from-literal",
        purpose: "Create a ConfigMap from command-line key-value pairs",
        example: "kubectl create configmap firstcm --from-literal=env=dev --from-literal=app=swiggy",
        notes: "Repeat --from-literal once for each key-value pair.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-4",
        command: "kubectl create configmap --from-env-file",
        purpose: "Create a ConfigMap from KEY=VALUE entries in a file",
        example: "kubectl create configmap secondcm --from-env-file=file.env",
        notes: "Blank lines and lines beginning with # are ignored.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-5",
        command: "kubectl create configmap --from-file",
        purpose: "Create a ConfigMap containing an entire file",
        example: "kubectl create configmap thirdcm --from-file=app.properties",
        notes: "Use --from-file=custom-key=app.properties to choose a key instead of using the filename.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-6",
        command: "kubectl apply -f",
        purpose: "Create or update resources from declarative manifests",
        example: "kubectl apply -f configmap.yaml",
        notes: "Prefer apply over create for manifests that will be maintained over time.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-7",
        command: "kubectl exec -- printenv",
        purpose: "Verify environment variables inside a running container",
        example: "kubectl exec firstpod -- printenv",
        notes: "This executes printenv directly and does not require Bash to exist in the image.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-8",
        command: "kubectl get secrets",
        purpose: "List Secrets in the current namespace",
        example: "kubectl get secrets",
        notes: "Secret values are not printed by this command.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-9",
        command: "kubectl describe secret",
        purpose: "Display Secret metadata and the size of each stored value",
        example: "kubectl describe secret secondsecret",
        notes: "Describe intentionally does not reveal decoded secret values.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-10",
        command: "kubectl create secret generic",
        purpose: "Create an Opaque Secret from literal values",
        example: "kubectl create secret generic firstsecret --from-literal=username=aswanth --from-literal='password=aswanth@123'",
        notes: "Quote values containing characters that the shell may interpret.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-11",
        command: "base64",
        purpose: "Encode plain text for the data field of a Secret manifest",
        example: "echo -n 'aswanth@123' | base64",
        notes: "Use echo -n to prevent a trailing newline from becoming part of the encoded value.",
      },
      {
        id: "kubernetes-configmaps-secrets-cmd-12",
        command: "kubectl get secret -o jsonpath",
        purpose: "Read and decode a Secret value for verification",
        example: "kubectl get secret secondsecret -o jsonpath='{.data.username}' | base64 --decode; echo",
        notes: "Decoded output is sensitive. Avoid exposing it in shared terminals or logs.",
      },
    ],
    screenshots: [
      {
        title: "file.env",
        caption: "Environment-file input used to create secondcm.",
        type: "manifest",
        language: "dotenv",
        code: `app=swiggy
version=2.0.1
environment=dev`,
      },
      {
        title: "app.properties",
        caption: "Sample regular file stored as one value in thirdcm.",
        type: "manifest",
        language: "properties",
        code: `app.name=swiggy
app.version=2.0.1
app.port=8080
feature.orders.enabled=true`,
      },
      {
        title: "configmap.yaml",
        caption: "Declarative ConfigMap containing application configuration.",
        type: "manifest",
        language: "yaml",
        code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: fourthcm
data:
  app: "zomato"
  version: "3.0.1"
  port: "4311"`,
      },
      {
        title: "pod-configmap-envfrom.yaml",
        caption: "Inject every key from fourthcm and secondcm as environment variables.",
        type: "manifest",
        language: "yaml",
        code: `apiVersion: v1
kind: Pod
metadata:
  name: firstpod
spec:
  containers:
    - name: firstcontainer
      image: nginx:1.27
      ports:
        - containerPort: 80
      envFrom:
        - configMapRef:
            name: fourthcm
        - configMapRef:
            name: secondcm`,
      },
      {
        title: "pod-configmap-keyref.yaml",
        caption: "Inject selected keys from different ConfigMaps.",
        type: "manifest",
        language: "yaml",
        code: `apiVersion: v1
kind: Pod
metadata:
  name: config-key-pod
spec:
  containers:
    - name: firstcontainer
      image: nginx:1.27
      ports:
        - containerPort: 80
      env:
        - name: APP_PORT
          valueFrom:
            configMapKeyRef:
              name: fourthcm
              key: port
        - name: APP_NAME
          valueFrom:
            configMapKeyRef:
              name: secondcm
              key: app`,
      },
      {
        title: "secret.yaml",
        caption: "Opaque Secret with base64-encoded username and password values.",
        type: "manifest",
        language: "yaml",
        code: `apiVersion: v1
kind: Secret
metadata:
  name: secondsecret
type: Opaque
data:
  username: YXN3YW50aA==
  password: YXN3YW50aEAxMjM=`,
      },
      {
        title: "pod-secret-envfrom.yaml",
        caption: "Inject every key from secondsecret as an environment variable.",
        type: "manifest",
        language: "yaml",
        code: `apiVersion: v1
kind: Pod
metadata:
  name: secret-env-pod
spec:
  containers:
    - name: firstcontainer
      image: nginx:1.27
      ports:
        - containerPort: 80
      envFrom:
        - secretRef:
            name: secondsecret`,
      },
      {
        title: "pod-secret-keyref.yaml",
        caption: "Inject selected username and password keys from secondsecret.",
        type: "manifest",
        language: "yaml",
        code: `apiVersion: v1
kind: Pod
metadata:
  name: secret-key-pod
spec:
  containers:
    - name: firstcontainer
      image: nginx:1.27
      ports:
        - containerPort: 80
      env:
        - name: APP_USERNAME
          valueFrom:
            secretKeyRef:
              name: secondsecret
              key: username
        - name: APP_PASSWORD
          valueFrom:
            secretKeyRef:
              name: secondsecret
              key: password`,
      },
    ],
    orderedContent: [
      {
        id: "configmaps",
        title: "1. ConfigMaps",
        definition: "A ConfigMap is a Kubernetes API object that stores non-sensitive configuration as key-value pairs. It keeps environment-specific settings outside the container image so the same image can be reused in multiple environments.",
        note: "ConfigMaps are suitable for application names, versions, ports, feature flags, and configuration files. Do not use them for passwords, tokens, or certificates.",
        groups: [
          {
            title: "View and inspect ConfigMaps",
            description: "List the ConfigMaps in the current namespace and inspect the keys and values stored in a specific ConfigMap.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-1", "kubernetes-configmaps-secrets-cmd-2"],
            files: [],
          },
          {
            title: "Imperative: literal values",
            description: "Create a ConfigMap directly from one or more key-value pairs supplied in the command.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-3"],
            files: [],
          },
          {
            title: "Imperative: environment file",
            description: "Create a ConfigMap by importing every KEY=VALUE entry from an environment file.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-4"],
            files: ["file.env"],
          },
          {
            title: "Imperative: regular file",
            description: "Create a ConfigMap where the filename becomes the key and the complete file contents become the value.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-5"],
            files: ["app.properties"],
          },
          {
            title: "Declarative ConfigMap",
            description: "Define the ConfigMap in YAML so it can be reviewed, version-controlled, and applied repeatedly.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-6"],
            files: ["configmap.yaml"],
          },
          {
            title: "Attach complete ConfigMaps to a container",
            description: "Use envFrom with configMapRef to expose every key from fourthcm and secondcm as container environment variables.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-7"],
            runCommands: ["kubectl apply -f pod-configmap-envfrom.yaml", "kubectl exec firstpod -- printenv"],
            files: ["pod-configmap-envfrom.yaml"],
          },
          {
            title: "Attach selected ConfigMap values",
            description: "Use configMapKeyRef when the container needs only selected keys or when the environment-variable names should be customized.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-7"],
            runCommands: ["kubectl apply -f pod-configmap-keyref.yaml", "kubectl exec config-key-pod -- printenv"],
            files: ["pod-configmap-keyref.yaml"],
          },
        ],
      },
      {
        id: "secrets",
        title: "2. Secrets",
        definition: "A Secret is a Kubernetes API object used for sensitive values such as usernames, passwords, API tokens, and certificates. Secret data is base64-encoded by default, so access must still be protected with RBAC and encryption at rest.",
        note: "Base64 encoding is reversible and is not encryption. Avoid exposing decoded values in terminal history, logs, screenshots, or source control.",
        groups: [
          {
            title: "View and inspect Secrets",
            description: "List Secrets in the current namespace and inspect the metadata and stored key names for a specific Secret.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-8", "kubernetes-configmaps-secrets-cmd-9"],
            files: [],
          },
          {
            title: "Imperative: literal values",
            description: "Create an Opaque Secret directly from username and password literals.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-10"],
            files: [],
          },
          {
            title: "Declarative Secret",
            description: "Encode each plain-text value with base64, place the output under data, and apply the Secret manifest.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-11", "kubernetes-configmaps-secrets-cmd-12"],
            runCommands: ["echo -n 'aswanth' | base64", "echo -n 'aswanth@123' | base64", "kubectl apply -f secret.yaml"],
            files: ["secret.yaml"],
          },
          {
            title: "Attach a complete Secret to a container",
            description: "Use envFrom with secretRef to expose every key from secondsecret as a container environment variable.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-7"],
            runCommands: ["kubectl apply -f pod-secret-envfrom.yaml", "kubectl exec secret-env-pod -- printenv"],
            files: ["pod-secret-envfrom.yaml"],
          },
          {
            title: "Attach selected Secret values",
            description: "Use secretKeyRef to select individual Secret keys and expose them under application-specific environment-variable names.",
            commandIds: ["kubernetes-configmaps-secrets-cmd-7"],
            runCommands: ["kubectl apply -f pod-secret-keyref.yaml", "kubectl exec secret-key-pod -- printenv"],
            files: ["pod-secret-keyref.yaml"],
          },
        ],
      },
    ],
    exercise: "Create firstcm, secondcm, thirdcm, fourthcm, firstsecret, and secondsecret. Run one Pod that imports complete resources with envFrom and another that imports selected keys. Verify the variables with kubectl exec <pod-name> -- printenv, then update a ConfigMap and observe that existing environment variables do not change until the Pod is recreated.",
    scenario: "An organization deploys the same application image to development, staging, and production. Store environment-specific non-sensitive settings in ConfigMaps and credentials in Secrets. Reference them from the workload manifest so the image remains immutable while configuration changes between environments.",
    errors: [
      {
        title: "CreateContainerConfigError after referencing a ConfigMap or Secret",
        cause: "The referenced resource or key does not exist in the Pod namespace.",
        solution: "Run kubectl describe pod <pod-name>, verify the resource name and key spelling, and confirm both objects are in the same namespace.",
      },
      {
        title: "Secret value is incorrect after decoding",
        cause: "The encoded source included an unintended trailing newline.",
        solution: "Encode the original value again with echo -n 'value' | base64, update the Secret, and recreate the consuming Pod.",
      },
      {
        title: "Updated value is not visible inside the container",
        cause: "Environment variables sourced from ConfigMaps and Secrets are captured when the container starts.",
        solution: "Recreate or roll out the workload after updating the source object. Mounted ConfigMap and Secret volumes follow different update behavior.",
      },
      {
        title: "Invalid YAML or strict decoding error",
        cause: "Indentation is incorrect or a field such as env, envFrom, configMapRef, or secretKeyRef is nested at the wrong level.",
        solution: "Run kubectl apply --dry-run=client -f <file> before applying and compare indentation with the validated manifests in this session.",
      },
    ],
    interview: [
      {
        question: "What is the difference between a ConfigMap and a Secret?",
        answer: "ConfigMaps hold non-sensitive configuration. Secrets are intended for sensitive data and have access-control and storage features designed for that purpose, although data values are only base64-encoded unless encryption at rest is enabled.",
      },
      {
        question: "What is the difference between envFrom and configMapKeyRef or secretKeyRef?",
        answer: "envFrom imports every key from one resource as environment variables. The keyRef forms select one key and allow it to be exposed under a custom environment-variable name.",
      },
      {
        question: "Does changing a ConfigMap automatically update a container environment variable?",
        answer: "No. Environment variables are set during container startup. The Pod or workload must be recreated or restarted to receive the new value.",
      },
      {
        question: "Is base64 encoding sufficient protection for Secret values?",
        answer: "No. Base64 is reversible encoding. Use RBAC, encryption at rest, secure delivery practices, and an external secret manager when appropriate.",
      },
    ],
    revision: [
      "ConfigMap: non-sensitive key-value configuration stored outside the image.",
      "Secret: sensitive values; data entries are base64-encoded and require RBAC protection.",
      "envFrom imports all keys; configMapKeyRef and secretKeyRef import selected keys.",
      "Use kubectl apply -f for repeatable declarative resource management.",
      "Use kubectl exec <pod> -- printenv to verify injected environment variables.",
    ],
    references: [
      { label: "Kubernetes ConfigMaps documentation", url: "https://kubernetes.io/docs/concepts/configuration/configmap/" },
      { label: "Kubernetes Secrets documentation", url: "https://kubernetes.io/docs/concepts/configuration/secret/" },
      { label: "Define environment variables for a container", url: "https://kubernetes.io/docs/tasks/inject-data-application/define-environment-variable-container/" },
    ],
    related: ["kubernetes/pods", "kubernetes/deployments", "docker/dockerfile"],
  };
}

export const concepts = catalog.map((concept, conceptIndex) => ({
  ...concept,
  sessions: concept.sessions.map((entry, sessionIndex) => {
    const session = makeSession(concept, entry, sessionIndex, conceptIndex);
    return entry[0] === "configmaps-secrets"
      ? buildConfigMapsAndSecretsSession(session)
      : buildOrderedSession(session, concept);
  }),
}));

export const allSessions = concepts.flatMap((concept) =>
  concept.sessions.map((session) => ({ ...session, conceptSlug: concept.slug, conceptName: concept.name, color: concept.color })),
);

export function getConcept(slug) {
  return concepts.find((concept) => concept.slug === slug);
}

export function getSession(conceptSlug, sessionSlug) {
  const concept = getConcept(conceptSlug);
  const session = concept?.sessions.find((item) => item.slug === sessionSlug);
  return session ? { ...session, conceptSlug: concept.slug, conceptName: concept.name, color: concept.color } : null;
}

export function getRelatedSessions(session) {
  return session.related.map((path) => {
    const [conceptSlug, sessionSlug] = path.split("/");
    return getSession(conceptSlug, sessionSlug);
  }).filter(Boolean);
}

export function searchableText(session) {
  const orderedText = session.orderedContent?.flatMap((section) => [
    section.title,
    section.definition,
    section.note,
    ...section.groups.flatMap((group) => [group.title, group.description, ...(group.runCommands || [])]),
  ]) || [];
  return [
    session.title, session.conceptName, session.summary, ...session.tags, ...session.topics, ...session.theory,
    session.architecture, session.exercise, session.scenario, ...session.revision,
    ...session.setupSteps.flatMap((step) => [step.title, step.description, step.command, step.notes]),
    ...session.commands.flatMap((command) => Object.values(command)),
    ...session.screenshots.flatMap((shot) => [shot.title, shot.caption, shot.code || ""]),
    ...orderedText,
    ...session.errors.flatMap((error) => Object.values(error)),
    ...session.interview.flatMap((item) => Object.values(item)),
  ].join(" ").toLowerCase();
}
