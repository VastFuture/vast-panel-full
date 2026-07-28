"""\nVast-Panel - Main dashboard for VastFuture organization\n"""\n\n__version__ = "0.1.0"\n\nclass VastPanel:\n    def __init__(self, org_name="VastFuture"):
        self.org_name = org_name
        self.projects = []
    
    def add_project(self, name):
        self.projects.append(name)
        print(f"Added: {name}")
    
    def list_projects(self):
        print(f"Projects in {self.org_name}:")
        for p in self.projects:
            print(f"  - {p}")


def main():
    panel = VastPanel()
    panel.add_project("vast-panel")
    panel.list_projects()
    print("Vast-Panel ready!")


if __name__ == "__main__":
    main()