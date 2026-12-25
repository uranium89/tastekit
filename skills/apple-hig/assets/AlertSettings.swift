import SwiftUI

/// iOS 16+. Present inside an existing navigation stack.
/// These preferences illustrate local filtering only. Delivery and system
/// notification authorization belong to the host app.
struct AlertSettings: View {
    enum Priority: String, CaseIterable {
        case all, high, critical

        var label: LocalizedStringKey {
            switch self {
            case .all: "All incidents"
            case .high: "High and critical"
            case .critical: "Critical only"
            }
        }
    }

    @AppStorage("beacon.includeAssignedOnly") private var assignedOnly = false
    @AppStorage("beacon.priority") private var priority = Priority.high
    @AppStorage("beacon.includeResolved") private var includeResolved = true

    var body: some View {
        Form {
            Section {
                Toggle("Only incidents assigned to me", isOn: $assignedOnly)
                Picker("Priority", selection: $priority) {
                    ForEach(Priority.allCases, id: \.self) { level in
                        Text(level.label).tag(level)
                    }
                }
                .pickerStyle(.navigationLink)
            } header: {
                Text("New incidents")
            } footer: {
                Text(assignedOnly
                     ? "You’ll only see alerts for your own incidents at the selected priority."
                     : "You’ll see alerts for your whole team at the selected priority.")
            }

            Section {
                Toggle("When an incident is resolved", isOn: $includeResolved)
            } header: {
                Text("Follow-up alerts")
            } footer: {
                Text("Applies to incidents you received an alert about.")
            }
        }
        .navigationTitle("Incident alerts")
    }
}

struct AlertSettings_Previews: PreviewProvider {
    static var previews: some View {
        NavigationStack { AlertSettings() }
        NavigationStack { AlertSettings() }
            .dynamicTypeSize(.accessibility3)
            .preferredColorScheme(.dark)
    }
}
