"""
Test script to verify backend DAG validation is working correctly
"""

def test_is_dag():
    """Test the DAG validation algorithm"""
    from main import is_dag, Node, Edge

    print("🧪 Testing DAG Validation Algorithm\n")

    # Test 1: Valid DAG (Linear)
    print("Test 1: Linear Pipeline (A → B → C)")
    nodes1 = [
        Node(id="A", type="input", position={"x": 0, "y": 0}, data={}),
        Node(id="B", type="llm", position={"x": 100, "y": 0}, data={}),
        Node(id="C", type="output", position={"x": 200, "y": 0}, data={}),
    ]
    edges1 = [
        Edge(id="e1", source="A", target="B"),
        Edge(id="e2", source="B", target="C"),
    ]
    result1 = is_dag(nodes1, edges1)
    print(f"   Result: {'✅ Valid DAG' if result1 else '❌ Not a DAG'}")
    print(f"   Expected: True, Got: {result1}\n")

    # Test 2: Valid DAG (Branching)
    print("Test 2: Branching Pipeline")
    print("   A → B → C")
    print("   A → D → C")
    nodes2 = [
        Node(id="A", type="input", position={"x": 0, "y": 0}, data={}),
        Node(id="B", type="llm", position={"x": 100, "y": 0}, data={}),
        Node(id="C", type="output", position={"x": 200, "y": 0}, data={}),
        Node(id="D", type="transform", position={"x": 100, "y": 100}, data={}),
    ]
    edges2 = [
        Edge(id="e1", source="A", target="B"),
        Edge(id="e2", source="B", target="C"),
        Edge(id="e3", source="A", target="D"),
        Edge(id="e4", source="D", target="C"),
    ]
    result2 = is_dag(nodes2, edges2)
    print(f"   Result: {'✅ Valid DAG' if result2 else '❌ Not a DAG'}")
    print(f"   Expected: True, Got: {result2}\n")

    # Test 3: Invalid DAG (Simple Cycle)
    print("Test 3: Simple Cycle")
    print("   A → B → C")
    print("   ↑       ↓")
    print("   └───────┘")
    nodes3 = [
        Node(id="A", type="input", position={"x": 0, "y": 0}, data={}),
        Node(id="B", type="llm", position={"x": 100, "y": 0}, data={}),
        Node(id="C", type="output", position={"x": 200, "y": 0}, data={}),
    ]
    edges3 = [
        Edge(id="e1", source="A", target="B"),
        Edge(id="e2", source="B", target="C"),
        Edge(id="e3", source="C", target="A"),  # Creates cycle!
    ]
    result3 = is_dag(nodes3, edges3)
    print(f"   Result: {'✅ Valid DAG' if result3 else '❌ Not a DAG (Cycle detected!)'}")
    print(f"   Expected: False, Got: {result3}\n")

    # Test 4: Invalid DAG (Self-loop)
    print("Test 4: Self-loop")
    print("   A → A")
    nodes4 = [
        Node(id="A", type="input", position={"x": 0, "y": 0}, data={}),
    ]
    edges4 = [
        Edge(id="e1", source="A", target="A"),  # Self-loop!
    ]
    result4 = is_dag(nodes4, edges4)
    print(f"   Result: {'✅ Valid DAG' if result4 else '❌ Not a DAG (Self-loop!)'}")
    print(f"   Expected: False, Got: {result4}\n")

    # Test 5: Empty pipeline
    print("Test 5: Empty Pipeline (No nodes)")
    nodes5 = []
    edges5 = []
    result5 = is_dag(nodes5, edges5)
    print(f"   Result: {'✅ Valid DAG' if result5 else '❌ Not a DAG'}")
    print(f"   Expected: True, Got: {result5}\n")

    # Summary
    all_passed = (
        result1 == True and
        result2 == True and
        result3 == False and
        result4 == False and
        result5 == True
    )

    print("=" * 50)
    if all_passed:
        print("✅ ALL TESTS PASSED!")
        print("The DAG validation algorithm is working correctly!")
    else:
        print("❌ SOME TESTS FAILED")
        print("Please check the implementation")
    print("=" * 50)

    return all_passed


if __name__ == "__main__":
    test_is_dag()
