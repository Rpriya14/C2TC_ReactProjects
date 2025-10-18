import React, { Component } from "react";

class EmployeeList extends Component {
  constructor(props) {
    super(props);
    // Load from localStorage or default list
    const savedEmployees = JSON.parse(localStorage.getItem("employees"));
    this.state = {
      employees: savedEmployees || ["John", "Anitha", "Suresh"],
      newEmployee: ""
    };

    this.handleAddEmployee = this.handleAddEmployee.bind(this);
  }

  componentDidMount() {
    console.log("componentDidMount: Component mounted");

    // Add "Meera" only if not already in list
    if (!this.state.employees.includes("Meera")) {
      this.setState(
        (prevState) => ({ employees: [...prevState.employees, "Meera"] }),
        () => {
          localStorage.setItem("employees", JSON.stringify(this.state.employees));
        }
      );
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.employees !== this.state.employees) {
      console.log("componentDidUpdate: Employee list updated");
      localStorage.setItem("employees", JSON.stringify(this.state.employees));
    }
  }

  removeEmployee = (index) => {
    this.setState((prevState) => ({
      employees: prevState.employees.filter((_, i) => i !== index)
    }));
  };

  handleAddEmployee() {
    const { newEmployee } = this.state;
    if (newEmployee.trim() !== "") {
      this.setState(
        (prevState) => ({
          employees: [...prevState.employees, newEmployee],
          newEmployee: ""
        }),
        () => {
          localStorage.setItem("employees", JSON.stringify(this.state.employees));
        }
      );
    }
  }

  handleInputChange = (event) => {
    this.setState({ newEmployee: event.target.value });
  };

  render() {
    return (
      <div style={{ maxWidth: "400px", margin: "20px auto", textAlign: "left" }}>
        <h2>Employees</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {this.state.employees.map((employee, index) => (
            <li
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px",
                padding: "5px 10px",
                border: "1px solid #ccc",
                borderRadius: "4px"
              }}
            >
              <span>{employee}</span>
              <button
                onClick={() => this.removeEmployee(index)}
                style={{
                  backgroundColor: "#ff4d4d",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  padding: "4px 8px",
                  cursor: "pointer"
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
          <input
            type="text"
            value={this.state.newEmployee}
            onChange={this.handleInputChange}
            placeholder="Enter employee name"
            style={{
              flex: "1",
              padding: "5px 10px",
              borderRadius: "4px",
              border: "1px solid #ccc"
            }}
          />
          <button
            onClick={this.handleAddEmployee}
            style={{
              backgroundColor: "#4CAF50",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              padding: "6px 12px",
              cursor: "pointer"
            }}
          >
            Add Employee
          </button>
        </div>
      </div>
    );
  }
}

export default EmployeeList;
