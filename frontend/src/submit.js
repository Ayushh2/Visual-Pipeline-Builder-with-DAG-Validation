import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export const submitPipeline = async (nodes, edges) => {
  try {
    console.log('📤 Submitting pipeline...');
    console.log(`Nodes: ${nodes.length}, Edges: ${edges.length}`);

    const response = await axios.post(
      `${API_BASE_URL}/pipelines/parse`,
      {
        nodes,
        edges,
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    console.log('✅ Backend response:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Failed to submit pipeline:', error);
    throw error;
  }
};
